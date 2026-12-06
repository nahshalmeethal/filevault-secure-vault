"""User accounts, JWT authentication (Enhancement 1) and 2FA (Enhancement 4).

Enhancement 2: users live in SQLite (core/database.py), not users.json.
Passwords are stored only as PBKDF2-HMAC-SHA256 hashes with a per-user
random salt. Login returns a JWT (HS256, 24 h).

Enhancement 4 — two-factor authentication (TOTP):
  * setup_2fa()      — creates a TOTP secret + provisioning URI
  * enable_2fa()     — verifies a code, turns 2FA on, issues backup codes
  * verify_totp()    — checks a 6-digit code (1-step window)
  * verify_backup_code() — one-time backup code, consumed on use
  * login with 2FA: authenticate_user() returns {"requires_2fa": True}
    when the account has 2FA on; the token is only issued after
    POST /api/auth/login/2fa verifies the code.
"""
import hashlib
import json
import re
import secrets
from datetime import datetime, timedelta, timezone

import jwt
import pyotp
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from .config import (
    JWT_ALGORITHM,
    JWT_EXPIRE_MINUTES,
    JWT_SECRET,
    USER_PBKDF2_ITERATIONS,
)
from .database import (
    AppearanceSettings, AuditLog, File, ShareLink, User, UserAvatar,
    UsedUsername, get_db,
)

_bearer = HTTPBearer(auto_error=False)


def hash_user_password(password: str, salt: bytes | None = None) -> str:
    """Return 'salt_hex$hash_hex' for a user password."""
    salt = salt or secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac(
        "sha256", password.encode("utf-8"), salt,
        USER_PBKDF2_ITERATIONS,
    )
    return f"{salt.hex()}${digest.hex()}"


def verify_user_password(password: str, stored: str) -> bool:
    try:
        salt_hex, hash_hex = stored.split("$", 1)
        digest = hashlib.pbkdf2_hmac(
            "sha256", password.encode("utf-8"), bytes.fromhex(salt_hex),
            USER_PBKDF2_ITERATIONS,
        )
        return secrets.compare_digest(digest.hex(), hash_hex)
    except (ValueError, TypeError):
        return False


def get_user(username: str, db: Session) -> User | None:
    return db.get(User, username.strip().lower())


# --- Username & password rules (v2.2.0) -------------------------------
# Username: 3–30 chars, letters/numbers/underscore/dot only, no spaces.
# Stored lowercased and trimmed, so "Nahshal" and "nahshal" are the
# same name and a username can only be taken once.
_USERNAME_RE = re.compile(r"^[A-Za-z0-9_.]{3,30}$")
# Password: 8+ chars, at least one letter, one number, one special char.
_SPECIAL_CHARS = set("!@#$%^&*_-+=")


def validate_username(username: str) -> str:
    """Trim + lowercase a username, or raise ValueError saying why not."""
    name = (username or "").strip().lower()
    if len(name) < 3 or len(name) > 30:
        raise ValueError("Username must be 3–30 characters.")
    if " " in (username or ""):
        raise ValueError("Username cannot contain spaces.")
    if not _USERNAME_RE.match(name):
        raise ValueError(
            "Username may only contain letters, numbers, underscore "
            "and dot.")
    return name


def validate_password_strength(password: str) -> None:
    """Raise ValueError naming exactly which password rule failed."""
    password = password or ""
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters.")
    if not any(c.isalpha() for c in password):
        raise ValueError("Password must contain at least one letter.")
    if not any(c.isdigit() for c in password):
        raise ValueError("Password must contain at least one number.")
    if not any(c in _SPECIAL_CHARS for c in password):
        raise ValueError(
            "Password must contain at least one special character "
            "(! @ # $ % ^ & * _ - + =).")


def record_username(username: str, db: Session) -> None:
    """Permanently record a username as used (v2.3.0 lock).

    Idempotent — recording the same name twice is a no-op.
    """
    name = (username or "").strip().lower()
    if name and db.get(UsedUsername, name) is None:
        db.add(UsedUsername(username=name))


def is_username_used(username: str, db: Session) -> bool:
    """True if the name was ever used — by a live account or a
    renamed-away one. A used name is locked forever."""
    name = (username or "").strip().lower()
    return bool(name) and db.get(UsedUsername, name) is not None


def username_available(username: str, db: Session) -> dict:
    """For GET /api/auth/username-available — live check while typing."""
    try:
        name = validate_username(username)
    except ValueError as exc:
        return {"username": (username or "").strip(),
                "available": False, "reason": str(exc)}
    taken = get_user(name, db) is not None or is_username_used(name, db)
    return {"username": name, "available": not taken,
            "reason": "Username is already taken." if taken else None}


def create_user(username: str, password: str, db: Session) -> dict:
    """Register a user. Raises ValueError if the name is taken/weak."""
    username = validate_username(username)
    validate_password_strength(password)
    if get_user(username, db) is not None or is_username_used(username, db):
        raise ValueError("Username is already taken.")
    user = User(username=username,
                password_hash=hash_user_password(password))
    db.add(user)
    record_username(username, db)  # the name is now locked forever
    db.commit()
    db.refresh(user)
    return {"username": username,
            "created_at": user.created_at.isoformat()
            if user.created_at else None}


def change_username(old_username: str, new_username: str,
                    password: str, db: Session) -> str:
    """Change a username — one way only (v2.3.0).

    Requires the account password (re-check). The new name must be
    free AND never used before. The old name is recorded in the
    permanent lock: it can never be used again by anyone, including
    the person who gave it up — there is no way back.

    Everything that points at the old name moves with it: files,
    share links, audit log, appearance settings and the avatar.
    Returns the new username.
    """
    user = get_user(old_username, db)
    if user is None or not verify_user_password(password,
                                                user.password_hash):
        raise ValueError("Current password is incorrect.")
    new = validate_username(new_username)
    old = user.username
    if new == old:
        raise ValueError("That is already your username.")
    if get_user(new, db) is not None or is_username_used(new, db):
        raise ValueError(
            "Username is already taken — and it can never be used again.")
    # Move every row that references the old name first, then the
    # account itself (username is the primary key everywhere).
    db.query(File).filter(File.owner == old).update({"owner": new})
    db.query(ShareLink).filter(ShareLink.owner == old).update(
        {"owner": new})
    db.query(AuditLog).filter(AuditLog.user == old).update({"user": new})
    db.query(AppearanceSettings).filter(
        AppearanceSettings.username == old).update({"username": new})
    db.query(UserAvatar).filter(UserAvatar.username == old).update(
        {"username": new})
    user.username = new
    record_username(old, db)  # lock the old name forever
    record_username(new, db)
    db.commit()
    return new


def change_password(username: str, current_password: str,
                    new_password: str, db: Session) -> None:
    """Change a password — checks the old one, then the strength rules."""
    user = get_user(username, db)
    if user is None or not verify_user_password(current_password,
                                                user.password_hash):
        raise ValueError("Current password is incorrect.")
    validate_password_strength(new_password)
    user.password_hash = hash_user_password(new_password)
    db.commit()


def authenticate_user(username: str, password: str,
                      db: Session) -> dict | None:
    """Returns {'username': ...} or {'username': ..., 'requires_2fa': True}."""
    user = get_user(username, db)
    if user and verify_user_password(password, user.password_hash):
        out = {"username": user.username}
        if user.totp_enabled:
            out["requires_2fa"] = True
        return out
    return None


def create_access_token(username: str) -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": username,
        "iat": now,
        "exp": now + timedelta(minutes=JWT_EXPIRE_MINUTES),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def create_2fa_challenge_token(username: str) -> str:
    """Short-lived (5 min) token proving step 1 of login passed.

    The 2FA step only accepts this token (or, for old clients, the
    username) — a code alone, without a passed password, is useless.
    Each token carries a unique id (jti) and is single-use: once a
    2FA login succeeds with it, it can never be replayed.
    """
    now = datetime.now(timezone.utc)
    payload = {"sub": username, "purpose": "2fa_challenge",
               "jti": secrets.token_hex(8),
               "iat": now, "exp": now + timedelta(minutes=5)}
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


# Challenge token ids already used for a successful 2FA login.
_used_challenge_jtis: set = set()


def verify_2fa_challenge_token(token: str) -> str | None:
    """Return the username from a valid, unused challenge token."""
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.InvalidTokenError:
        return None
    if payload.get("purpose") != "2fa_challenge":
        return None
    if payload.get("jti") in _used_challenge_jtis:
        return None
    return payload.get("sub")


def consume_2fa_challenge_token(token: str) -> None:
    """Mark a challenge token used (call after a successful 2FA login)."""
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        if payload.get("jti"):
            _used_challenge_jtis.add(payload["jti"])
    except jwt.InvalidTokenError:
        pass


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(_bearer),
    db: Session = Depends(get_db),
) -> dict:
    """FastAPI dependency — returns {'username': ...} or raises 401."""
    if credentials is None or credentials.scheme.lower() != "bearer":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing or invalid Authorization header. Log in first.",
        )
    try:
        payload = jwt.decode(
            credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM]
        )
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired. Log in again.",
        ) from None
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid token.",
        ) from None
    username = payload.get("sub")
    if not username or get_user(username, db) is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User no longer exists.",
        ) from None
    return {"username": username}


# --- Two-factor authentication (Enhancement 4) ------------------------

def setup_2fa(username: str, db: Session) -> dict:
    """Create (or replace) a TOTP secret for the user, not yet enabled."""
    user = get_user(username, db)
    if user is None:
        raise ValueError("User not found.")
    secret = pyotp.random_base32()
    user.totp_secret = secret
    user.totp_enabled = False
    db.commit()
    uri = pyotp.TOTP(secret).provisioning_uri(
        name=username, issuer_name="FileVault")
    return {"secret": secret, "provisioning_uri": uri}


def verify_totp(username: str, code: str, db: Session) -> bool:
    user = get_user(username, db)
    if user is None or not user.totp_secret:
        return False
    return pyotp.TOTP(user.totp_secret).verify(str(code).strip(),
                                                valid_window=1)


def enable_2fa(username: str, code: str, db: Session) -> list[str]:
    """Verify a code, turn 2FA on, and issue 8 one-time backup codes."""
    user = get_user(username, db)
    if user is None or not user.totp_secret:
        raise ValueError("Set up 2FA first.")
    if not verify_totp(username, code, db):
        raise ValueError("Invalid authenticator code.")
    codes = [secrets.token_hex(4) for _ in range(8)]  # 8-char codes
    user.backup_codes = json.dumps(
        [hash_user_password(c) for c in codes])
    user.totp_enabled = True
    db.commit()
    return codes


def disable_2fa(username: str, password: str, db: Session) -> None:
    user = get_user(username, db)
    if user is None or not verify_user_password(password, user.password_hash):
        raise ValueError("Incorrect password.")
    user.totp_enabled = False
    user.totp_secret = None
    user.backup_codes = None
    db.commit()


def disable_2fa_with_code(username: str, db: Session) -> None:
    """Turn 2FA off after the caller already verified a TOTP code."""
    user = get_user(username, db)
    if user is None:
        raise ValueError("User not found.")
    user.totp_enabled = False
    user.totp_secret = None
    user.backup_codes = None
    db.commit()


def verify_backup_code(username: str, code: str, db: Session) -> bool:
    """Check a backup code; if valid, consume it (one-time use)."""
    user = get_user(username, db)
    if user is None:
        return False
    remaining = []
    found = False
    for stored in user.backup_code_hashes():
        if not found and verify_user_password(code, stored):
            found = True  # consume: do not keep this one
        else:
            remaining.append(stored)
    if found:
        user.backup_codes = json.dumps(remaining) if remaining else None
        db.commit()
    return found


def totp_status(username: str, db: Session) -> dict:
    user = get_user(username, db)
    return {"username": username,
            "totp_enabled": bool(user and user.totp_enabled)}
