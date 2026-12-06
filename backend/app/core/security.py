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
from .database import User, get_db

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


def create_user(username: str, password: str, db: Session) -> dict:
    """Register a user. Raises ValueError if the name is taken/weak."""
    username = username.strip().lower()
    if len(username) < 3 or len(username) > 64:
        raise ValueError("Username must be 3–64 characters.")
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters.")
    if get_user(username, db) is not None:
        raise ValueError("Username is already taken.")
    user = User(username=username,
                password_hash=hash_user_password(password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return {"username": username,
            "created_at": user.created_at.isoformat()
            if user.created_at else None}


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
