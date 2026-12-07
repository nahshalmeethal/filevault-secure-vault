"""Biometric unlock routes (v3.0.0) — WebAuthn passkeys.

Registration (needs a JWT — the user is already logged in):
  POST /api/auth/webauthn/register/options
  POST /api/auth/webauthn/register/verify   {id, rawId, response, type}
  GET  /api/auth/webauthn/credentials       list this user's passkeys
  DELETE /api/auth/webauthn/credentials/{credential_id}

Login (no JWT — this IS the login):
  POST /api/auth/webauthn/login/options     {username}
  POST /api/auth/webauthn/login/verify      {username, id, rawId,
                                             response, type}
       -> JWT, or {requires_2fa, challenge_token} when the account
          has TOTP 2FA on (same as password login).

The password is never involved here and is never replaced: a
passkey is an *additional* way in, and password login keeps
working. If the device has no biometric authenticator, the
frontend hides the option entirely.
"""
import json

from fastapi import APIRouter, Depends, HTTPException, Request, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core import security, webauthn
from ..core.database import WebAuthnCredential, get_db
from ..core.ratelimit import rate_limit_auth
from ..core.storage import audit

router = APIRouter()


class LoginOptionsRequest(BaseModel):
    username: str


class CredentialResponse(BaseModel):
    id: str | None = None
    rawId: str | None = None
    response: dict = {}
    type: str | None = None
    transports: list[str] = []


def _credential_rows(username: str, db: Session) -> list:
    return (
        db.query(WebAuthnCredential)
        .filter(WebAuthnCredential.username == username)
        .order_by(WebAuthnCredential.created_at).all()
    )


def _row_dict(row: WebAuthnCredential) -> dict:
    return {
        "credential_id": row.credential_id,
        "public_key": row.public_key,
        "algorithm": row.algorithm,
        "sign_count": row.sign_count or 0,
    }


@router.post("/register/options")
def register_options(current: dict = Depends(security.get_current_user),
                     request: Request = None):
    return webauthn.registration_options(current["username"], request)


@router.post("/register/verify")
def register_verify(body: CredentialResponse,
                    current: dict = Depends(security.get_current_user),
                    db: Session = Depends(get_db),
                    request: Request = None):
    username = current["username"]
    try:
        out = webauthn.verify_registration(
            username, body.model_dump(), request)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    existing = db.get(WebAuthnCredential, out["credential_id"])
    if existing is not None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="This passkey is already registered.")
    row = WebAuthnCredential(
        credential_id=out["credential_id"], username=username,
        public_key=out["public_key_spki_b64"],
        algorithm=out["algorithm"], sign_count=0,
        transports=json.dumps(out["transports"]),
        name="Fingerprint / Face ID")
    db.add(row)
    db.commit()
    audit("webauthn_register", username, db=db)
    return {"credential_id": row.credential_id,
            "detail": "Passkey registered."}


@router.get("/credentials")
def list_credentials(current: dict = Depends(security.get_current_user),
                     db: Session = Depends(get_db)):
    return [{
        "credential_id": r.credential_id,
        "name": r.name,
        "algorithm": r.algorithm,
        "created_at": r.created_at.isoformat() if r.created_at else None,
    } for r in _credential_rows(current["username"], db)]


@router.delete("/credentials/{credential_id}")
def remove_credential(credential_id: str,
                      current: dict = Depends(security.get_current_user),
                      db: Session = Depends(get_db)):
    row = db.get(WebAuthnCredential, credential_id)
    if row is None or row.username != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Passkey not found.")
    db.delete(row)
    db.commit()
    audit("webauthn_remove", current["username"], db=db)
    return {"removed": credential_id}


@router.post("/login/options", dependencies=[Depends(rate_limit_auth)])
def login_options(body: LoginOptionsRequest, request: Request,
                  db: Session = Depends(get_db)):
    username = (body.username or "").strip().lower()
    rows = _credential_rows(username, db)
    if not rows:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No passkey is registered for this username. "
                   "Log in with your password instead.")
    return webauthn.authentication_options(
        username, [r.credential_id for r in rows], request)


@router.post("/login/verify", dependencies=[Depends(rate_limit_auth)])
def login_verify(body: CredentialResponse, request: Request,
                 db: Session = Depends(get_db)):
    payload = body.model_dump()
    # The credential id the browser used decides which stored
    # credential to check; the username comes from that row, so a
    # passkey can never log in as someone else.
    credential_id = payload.get("id") or payload.get("rawId") or ""
    row = db.get(WebAuthnCredential, credential_id)
    if row is None:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="Unknown passkey. Log in with your "
                                   "password instead.")
    username = row.username
    try:
        new_count = webauthn.verify_authentication(
            username, _row_dict(row), payload, request)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail=str(exc)) from exc
    row.sign_count = new_count
    db.commit()
    user = security.get_user(username, db)
    if user is None:  # account deleted between register and login
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,
                            detail="User no longer exists.")
    if user.totp_enabled:
        # Same second step as password login: the JWT only arrives
        # after the TOTP code.
        return {"requires_2fa": True, "username": username,
                "challenge_token":
                    security.create_2fa_challenge_token(username)}
    audit("webauthn_login", username, db=db)
    return {"access_token": security.create_access_token(username),
            "token_type": "bearer"}
