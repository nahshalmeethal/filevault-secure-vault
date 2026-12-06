"""User accounts and JWT authentication (Enhancement 1).

Users are stored in backend/storage/users.json (JSON file store —
Enhancement 2 will replace this with a real database). Passwords are
stored only as PBKDF2-HMAC-SHA256 hashes with a per-user random salt.
Login returns a JWT (HS256, 24 h) that must be sent as
``Authorization: Bearer <token>`` on every /api/files request.
"""
import hashlib
import json
import secrets
from datetime import datetime, timedelta, timezone
from pathlib import Path

import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from .config import (
    JWT_ALGORITHM,
    JWT_EXPIRE_MINUTES,
    JWT_SECRET,
    USER_PBKDF2_ITERATIONS,
    USERS_FILE,
)

_bearer = HTTPBearer(auto_error=False)


def _load_users() -> dict:
    if not USERS_FILE.exists():
        return {}
    try:
        return json.loads(USERS_FILE.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return {}


def _save_users(users: dict) -> None:
    USERS_FILE.parent.mkdir(parents=True, exist_ok=True)
    tmp = USERS_FILE.with_suffix(".json.tmp")
    tmp.write_text(json.dumps(users, indent=2), encoding="utf-8")
    tmp.replace(USERS_FILE)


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


def create_user(username: str, password: str) -> dict:
    """Register a user. Raises ValueError if the name is taken/weak."""
    username = username.strip().lower()
    if len(username) < 3 or len(username) > 64:
        raise ValueError("Username must be 3–64 characters.")
    if len(password) < 8:
        raise ValueError("Password must be at least 8 characters.")
    users = _load_users()
    if username in users:
        raise ValueError("Username is already taken.")
    users[username] = {
        "username": username,
        "password_hash": hash_user_password(password),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    _save_users(users)
    return {"username": username, "created_at": users[username]["created_at"]}


def authenticate_user(username: str, password: str) -> dict | None:
    users = _load_users()
    user = users.get(username.strip().lower())
    if user and verify_user_password(password, user["password_hash"]):
        return {"username": user["username"]}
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
    if not username or username not in _load_users():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User no longer exists.",
        )
    return {"username": username}
