"""Authentication routes — Enhancement 1 (JWT auth) + Enhancement 4 (2FA).

v2.2.0 — 2FA is OPTIONAL and OFF by default (it already was; this
release makes that explicit and safer):
  * Login with 2FA off: email+password only, straight to a JWT.
  * Login with 2FA on: password OK -> a short-lived challenge token
    (5 min, purpose "2fa_challenge"), then POST /login/2fa with that
    token + a TOTP code or a backup code -> JWT. A code alone, without
    a passed password, cannot log anyone in.
  * GET /api/auth/2fa/status -> {totp_enabled} for the Security panel.
  * Disable accepts the account password OR a valid TOTP code.
  * Backup codes: 8 one-time codes issued at enable time, shown once.

v2.2.0 — username & password rules (server-side, enforced here):
  * Username: 3–30 chars, letters/numbers/underscore/dot only, no
    spaces; trimmed and lowercased, so "Nahshal" == "nahshal".
    Unique — a name can only be taken once (case-insensitive).
  * Password: 8+ chars, at least one letter, one number, one special
    character (! @ # $ % ^ & * _ - + =). Each failed rule gets its own
    clear message. Enforced at registration and at password change.
  * GET /api/auth/username-available?username=... for a live check
    while typing. No profile/username-change endpoint exists, so
    registration + this endpoint are the whole surface.

v2.2.0 — "Are you human?" bot check (core/humancheck.py, built in,
no external service or API key):
  * GET /api/auth/human-challenge -> {challenge_id, question}.
    The answer stays on the server; single-use, 5 minutes.
  * Registration requires a valid challenge + answer (and rejects
    a filled honeypot field, and answers faster than 2 seconds).
  * Login requires it only after 3 failed attempts from the same IP.
  * FILEVAULT_HUMAN_CHECK=off skips it. A reCAPTCHA / hCaptcha /
    Turnstile swap-in is documented in humancheck.py — not wired in.

v2.3.0 — username change (one way only):
  * POST /api/auth/change-username {new_username, password} ->
    {username, access_token}. Needs the account password.
    The new name must be free AND never used before; the old name
    is locked forever — it can never be used again by anyone,
    including the person who gave it up. Files, shares, audit log,
    appearance and avatar move to the new name. A fresh JWT is
    returned because the old token names the old username.
  * GET /api/auth/username-available now also rejects names that
    were used before and given up, not just live accounts.

POST /api/auth/register            {username, password} -> 201
POST /api/auth/login               {username, password} -> JWT, or
                                   {requires_2fa, challenge_token}
POST /api/auth/login/2fa           {challenge_token, code|backup_code}
                                   (username still accepted for old
                                   clients) -> JWT
GET  /api/auth/me                  Bearer token -> {username, totp_enabled}
GET  /api/auth/username-available  ?username=... -> {available, reason}
POST /api/auth/change-password     {current_password, new_password}
GET  /api/auth/2fa/status          Bearer token -> {totp_enabled}
POST /api/auth/2fa/setup           Bearer token -> {secret, uri, qr}
POST /api/auth/2fa/enable          {code} -> {backup_codes} (shown once)
POST /api/auth/2fa/disable         {password} or {code} -> 2FA off
"""
import base64
import io

from fastapi import APIRouter, Depends, HTTPException, Query, Request, status
from pydantic import BaseModel, Field
from sqlalchemy.orm import Session

from ..core import firewall, humancheck, security
from ..core.database import get_db
from ..core.ratelimit import rate_limit_auth
from ..core.storage import audit

router = APIRouter()


class RegisterRequest(BaseModel):
    # Strict rules live in security.validate_username /
    # validate_password_strength so the error names the exact rule.
    username: str = Field(min_length=1, max_length=64)
    password: str = Field(min_length=1, max_length=128)
    # "Are you human?" (v2.2.0): challenge_id + answer from
    # GET /api/auth/human-challenge. Required while the check is on.
    challenge_id: str | None = None
    human_answer: str | None = None
    # Honeypot: hidden field humans never fill. If it arrives filled,
    # the request is from a bot — rejected, no details given.
    website: str | None = None


class LoginRequest(BaseModel):
    # Lenient on purpose: accounts created before v2.2.0 may have
    # longer usernames or weaker passwords — login must still work.
    username: str = Field(min_length=1, max_length=64)
    password: str = Field(min_length=1, max_length=128)
    # Only needed after 3 failed logins from the same IP.
    challenge_id: str | None = None
    human_answer: str | None = None


class AuthResponse(BaseModel):
    username: str
    created_at: str | None = None
    totp_enabled: bool = False


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TwoFactorLoginRequest(BaseModel):
    username: str | None = None
    challenge_token: str | None = None
    code: str | None = None
    backup_code: str | None = None


class TwoFactorEnableRequest(BaseModel):
    code: str


class TwoFactorDisableRequest(BaseModel):
    password: str | None = None
    code: str | None = None


class ChangeUsernameRequest(BaseModel):
    new_username: str = Field(min_length=1, max_length=64)
    password: str = Field(min_length=1, max_length=128)


class ChangePasswordRequest(BaseModel):
    current_password: str = Field(min_length=1, max_length=128)
    new_password: str = Field(min_length=1, max_length=128)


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


@router.get("/human-challenge")
def human_challenge():
    """Issue an "Are you human?" challenge (no login needed).

    Returns {challenge_id, question}. The answer is never in the
    response — it stays on the server. Single-use, 5 minutes.
    """
    return humancheck.issue_challenge()


@router.post("/register", response_model=AuthResponse,
             status_code=status.HTTP_201_CREATED,
             dependencies=[Depends(rate_limit_auth)])
def register(body: RegisterRequest, db: Session = Depends(get_db)):
    # Honeypot first: a filled hidden field means a bot. The error
    # is deliberately generic — it gives nothing away.
    if body.website:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Registration failed. Please prove "
                                   "you're human and try again.")
    ok, reason = humancheck.verify_challenge(body.challenge_id,
                                             body.human_answer)
    if not ok:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=humancheck.human_error_message(reason))
    try:
        user = security.create_user(body.username, body.password, db)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("register", user["username"], db=db)
    return {**user, "totp_enabled": False}


@router.get("/username-available")
def username_available(username: str = Query("", max_length=64),
                       db: Session = Depends(get_db)):
    return security.username_available(username, db)


@router.post("/login", dependencies=[Depends(rate_limit_auth)])
def login(body: LoginRequest, request: Request,
          db: Session = Depends(get_db)):
    ip = request.client.host if request.client else "unknown"
    # After 3 failed logins from this IP, a human check is required
    # before the password is even tried.
    if humancheck.login_needs_challenge(ip):
        ok, reason = humancheck.verify_challenge(body.challenge_id,
                                                 body.human_answer)
        if not ok:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=humancheck.human_error_message(reason))
    user = security.authenticate_user(body.username, body.password, db)
    if not user:
        humancheck.record_failed_login(ip)
        firewall.record_failed_login(ip)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password.",
        )
    humancheck.record_successful_login(ip)
    if user.get("requires_2fa"):
        # Step 1 passed — hand out a 5-minute challenge token. The
        # JWT is only issued after the second factor is verified.
        return {"requires_2fa": True, "username": user["username"],
                "challenge_token":
                    security.create_2fa_challenge_token(user["username"])}
    audit("login", user["username"], db=db)
    return {"access_token": security.create_access_token(user["username"]),
            "token_type": "bearer"}


@router.post("/login/2fa", response_model=TokenResponse,
             dependencies=[Depends(rate_limit_auth)])
def login_2fa(body: TwoFactorLoginRequest, db: Session = Depends(get_db)):
    username = None
    if body.challenge_token:
        username = security.verify_2fa_challenge_token(
            body.challenge_token)
        if not username:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Login challenge expired or invalid. "
                       "Log in with your password again.",
            )
    elif body.username:
        # Old clients: username without a challenge token. Still
        # requires the code, and the endpoint is rate-limited.
        username = body.username.strip().lower()
    else:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="A challenge token or username is "
                                   "required.")
    user = security.get_user(username, db)
    if user is None or not user.totp_enabled:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Two-factor authentication is not enabled for "
                   "this account.",
        )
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
    if body.challenge_token:
        security.consume_2fa_challenge_token(body.challenge_token)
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


@router.post("/change-username")
def change_username_route(body: ChangeUsernameRequest,
                          current: dict = Depends(security.get_current_user),
                          db: Session = Depends(get_db)):
    """Change a username — one way only (v2.3.0).

    Needs the account password. The old name is locked forever:
    it can never be used again, by anyone, including the person
    who gave it up. Returns the new name plus a fresh JWT, because
    the old token names the old username.
    """
    try:
        new_name = security.change_username(current["username"],
                                            body.new_username,
                                            body.password, db)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("username_change", new_name, db=db)
    return {"username": new_name,
            "access_token": security.create_access_token(new_name),
            "token_type": "bearer"}


@router.post("/change-password")
def change_password(body: ChangePasswordRequest,
                    current: dict = Depends(security.get_current_user),
                    db: Session = Depends(get_db)):
    try:
        security.change_password(current["username"],
                                 body.current_password,
                                 body.new_password, db)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("password_change", current["username"], db=db)
    return {"detail": "Password changed."}


@router.get("/2fa/status")
def two_fa_status(current: dict = Depends(security.get_current_user),
                  db: Session = Depends(get_db)):
    return security.totp_status(current["username"], db)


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
        if body.password:
            security.disable_2fa(current["username"], body.password, db)
        elif body.code:
            if not security.verify_totp(current["username"], body.code,
                                        db):
                raise ValueError("Invalid authenticator code.")
            security.disable_2fa_with_code(current["username"], db)
        else:
            raise ValueError("Your account password or an authenticator "
                             "code is required to turn off 2FA.")
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    audit("2fa_disable", current["username"], db=db)
    return {"totp_enabled": False}
