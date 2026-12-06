"""Authentication routes — Enhancement 1 (JWT auth) + Enhancement 4 (2FA).

POST /api/auth/register      {username, password} -> 201 {username, created_at}
POST /api/auth/login         {username, password} -> {access_token, token_type}
                             or {requires_2fa: true} when 2FA is on
POST /api/auth/login/2fa     {username, code} or {username, backup_code}
                             -> {access_token, token_type}
GET  /api/auth/me            Bearer token -> {username, totp_enabled}
POST /api/auth/2fa/setup     Bearer token -> {secret, provisioning_uri, qr_png}
POST /api/auth/2fa/enable    {code} -> {backup_codes} (shown once)
POST /api/auth/2fa/disable   {password} -> 2FA off
"""
import base64
import io

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..core import security
from ..core.database import get_db
from ..core.ratelimit import rate_limit_auth
from ..core.storage import audit

router = APIRouter()


class AuthRequest(BaseModel):
    username: str = Field(min_length=3, max_length=64)
    password: str = Field(min_length=8)


class AuthResponse(BaseModel):
    username: str
    created_at: str | None = None
    totp_enabled: bool = False


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TwoFactorLoginRequest(BaseModel):
    username: str
    code: str | None = None
    backup_code: str | None = None


class TwoFactorEnableRequest(BaseModel):
    code: str


class TwoFactorDisableRequest(BaseModel):
    password: str


def _qr_png_base64(uri: str) -> str | None:
    """QR code for the provisioning URI, as a base64 PNG (or None)."""
    try:
        import qrcode
        img = qrcode.make(uri)
        buf = io.BytesIO()
        img.save(buf, format="PNG")
        return base64.b64encode(buf.getvalue()).decode("ascii")
    except Exception:
        return None


@router.post("/register", response_model=AuthResponse,
             status_code=status.HTTP_201_CREATED,
             dependencies=[Depends(rate_limit_auth)])
def register(body: AuthRequest, db: Session = Depends(get_db)):
    try:
        user = security.create_user(body.username, body.password, db)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("register", user["username"], db=db)
    return {**user, "totp_enabled": False}


@router.post("/login", dependencies=[Depends(rate_limit_auth)])
def login(body: AuthRequest, db: Session = Depends(get_db)):
    user = security.authenticate_user(body.username, body.password, db)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password.",
        )
    if user.get("requires_2fa"):
        return {"requires_2fa": True, "username": user["username"]}
    audit("login", user["username"], db=db)
    return {"access_token": security.create_access_token(user["username"]),
            "token_type": "bearer"}


@router.post("/login/2fa", response_model=TokenResponse,
             dependencies=[Depends(rate_limit_auth)])
def login_2fa(body: TwoFactorLoginRequest, db: Session = Depends(get_db)):
    username = body.username.strip().lower()
    ok = False
    if body.code:
        ok = security.verify_totp(username, body.code, db)
    elif body.backup_code:
        ok = security.verify_backup_code(username, body.backup_code, db)
    if not ok:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authenticator or backup code.",
        )
    audit("login_2fa", username, db=db)
    return {"access_token": security.create_access_token(username),
            "token_type": "bearer"}


@router.get("/me", response_model=AuthResponse)
def me(current: dict = Depends(security.get_current_user),
       db: Session = Depends(get_db)):
    user = security.get_user(current["username"], db)
    return {
        "username": current["username"],
        "created_at": user.created_at.isoformat() if user and user.created_at
        else None,
        "totp_enabled": bool(user and user.totp_enabled),
    }


@router.post("/2fa/setup")
def setup_2fa(current: dict = Depends(security.get_current_user),
              db: Session = Depends(get_db)):
    try:
        out = security.setup_2fa(current["username"], db)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    return {
        "secret": out["secret"],
        "provisioning_uri": out["provisioning_uri"],
        "qr_png_base64": _qr_png_base64(out["provisioning_uri"]),
    }


@router.post("/2fa/enable")
def enable_2fa(body: TwoFactorEnableRequest,
               current: dict = Depends(security.get_current_user),
               db: Session = Depends(get_db)):
    try:
        codes = security.enable_2fa(current["username"], body.code, db)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("2fa_enable", current["username"], db=db)
    return {"totp_enabled": True,
            "backup_codes": codes,
            "note": "Save these backup codes now — each works once, "
                    "and they are never shown again."}


@router.post("/2fa/disable")
def disable_2fa(body: TwoFactorDisableRequest,
                current: dict = Depends(security.get_current_user),
                db: Session = Depends(get_db)):
    try:
        security.disable_2fa(current["username"], body.password, db)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("2fa_disable", current["username"], db=db)
    return {"totp_enabled": False}
