"""Database layer — Enhancement 2 (SQLite + SQLAlchemy).

Replaces the JSON file store from v1.1.0 (users.json + metadata/*.json).
Tables:
  users        — accounts (password hashes, TOTP state, backup codes)
  files        — one row per logical file (current_version points at the
                 latest FileVersion)
  file_versions — one row per version of a file (Enhancement 5)
  share_links  — password-protected share links (Enhancement 3)
  audit_log    — audit trail (was audit.jsonl in v1.1.0)

The database file lives at <storage>/filevault.db. Encrypted file blobs
stay on disk under <storage>/files/ — only metadata lives in the DB.
A migration script (backend/scripts/migrate_json_to_db.py) imports any
existing v1.1.0 JSON data into these tables.

Postgres (optional, v2.1.0): set FILEVAULT_DATABASE_URL to a
postgres:// URL and the same tables are created in Postgres instead
(needs psycopg — see requirements.txt). SQLite stays the default, and
is the right choice for the free hosting paths in DEPLOYMENT.md.
"""
import json
import os
from datetime import datetime, timezone
from pathlib import Path

from sqlalchemy import (
    Boolean, Column, DateTime, ForeignKey, Integer, LargeBinary, String,
    Text, create_engine,
)
from sqlalchemy.orm import declarative_base, relationship, sessionmaker

from .config import DATABASE_URL as CONFIG_DATABASE_URL, STORAGE_DIR


def resolve_database_url() -> str:
    """SQLite by default; a postgres:// URL from the environment wins."""
    url = (CONFIG_DATABASE_URL or "").strip()
    if not url:
        return f"sqlite:///{STORAGE_DIR / 'filevault.db'}"
    if url.startswith("postgres://"):
        # SQLAlchemy wants the driver named: postgresql+psycopg://
        return "postgresql+psycopg://" + url[len("postgres://"):]
    if url.startswith("postgresql://"):
        return "postgresql+psycopg://" + url[len("postgresql://"):]
    return url


DATABASE_URL = resolve_database_url()

if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(
        DATABASE_URL, connect_args={"check_same_thread": False}
    )
else:
    # Postgres (or any other URL): connection pooling is handled by
    # SQLAlchemy; no SQLite-only connect args.
    engine = create_engine(DATABASE_URL, pool_pre_ping=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)
Base = declarative_base()


def _now():
    return datetime.now(timezone.utc)


class User(Base):
    __tablename__ = "users"
    username = Column(String(64), primary_key=True)
    password_hash = Column(Text, nullable=False)
    created_at = Column(DateTime, default=_now, nullable=False)
    # 2FA (Enhancement 4)
    totp_secret = Column(String(64), nullable=True)
    totp_enabled = Column(Boolean, default=False, nullable=False)
    backup_codes = Column(Text, nullable=True)  # JSON list of hashed codes

    def backup_code_hashes(self) -> list:
        if not self.backup_codes:
            return []
        try:
            return json.loads(self.backup_codes)
        except (json.JSONDecodeError, TypeError):
            return []


class File(Base):
    __tablename__ = "files"
    file_id = Column(String(32), primary_key=True)
    owner = Column(String(64), ForeignKey("users.username"), nullable=False)
    filename = Column(String(255), nullable=False)
    size = Column(Integer, default=0, nullable=False)
    content_type = Column(String(128), default="application/octet-stream")
    label = Column(String(100), default="")
    category = Column(String(50), default="")
    notes = Column(String(500), default="")
    client_encrypted = Column(Boolean, default=False, nullable=False)
    current_version = Column(Integer, default=1, nullable=False)
    created_at = Column(DateTime, default=_now, nullable=False)

    versions = relationship(
        "FileVersion", back_populates="file",
        cascade="all, delete-orphan", order_by="FileVersion.version",
    )


class FileVersion(Base):
    __tablename__ = "file_versions"
    id = Column(Integer, primary_key=True, autoincrement=True)
    file_id = Column(String(32), ForeignKey("files.file_id"), nullable=False)
    version = Column(Integer, nullable=False)
    blob_name = Column(String(64), nullable=False)  # file in storage/files/
    size = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime, default=_now, nullable=False)

    file = relationship("File", back_populates="versions")


class ShareLink(Base):
    __tablename__ = "share_links"
    token = Column(String(32), primary_key=True)
    file_id = Column(String(32), ForeignKey("files.file_id"), nullable=False)
    owner = Column(String(64), ForeignKey("users.username"), nullable=False)
    password_hash = Column(Text, nullable=False)  # PBKDF2, never plain
    blob_name = Column(String(64), nullable=False)  # share blob in storage/files/
    expires_at = Column(DateTime, nullable=True)
    download_count = Column(Integer, default=0, nullable=False)
    is_active = Column(Boolean, default=True, nullable=False)
    created_at = Column(DateTime, default=_now, nullable=False)


class AuditLog(Base):
    __tablename__ = "audit_log"
    id = Column(Integer, primary_key=True, autoincrement=True)
    timestamp = Column(DateTime, default=_now, nullable=False)
    action = Column(String(64), nullable=False)
    user = Column(String(64), nullable=False)
    file_id = Column(String(32), nullable=True)
    detail = Column(String(500), default="")


class AppearanceSettings(Base):
    """Per-user website customization (v2.2.0).

    One row per user, JSON in `settings`. A separate table (not a
    column on users) so existing databases gain it automatically
    via create_all — no migration needed. Defaults live in
    routes/settings.py (DEFAULT_APPEARANCE).
    """
    __tablename__ = "appearance_settings"
    username = Column(String(64), ForeignKey("users.username"),
                      primary_key=True)
    settings = Column(Text, nullable=False, default="{}")
    updated_at = Column(DateTime, default=_now, nullable=False)


class UserAvatar(Base):
    """Profile photo (v2.3.0) — one small image per user.

    Stored in the database (not on disk) so it travels with the
    account. Max 2 MB, image files only — enforced in
    routes/settings.py. A separate table so existing databases gain
    it automatically via create_all — no migration needed.
    """
    __tablename__ = "user_avatars"
    username = Column(String(64), ForeignKey("users.username"),
                      primary_key=True)
    content_type = Column(String(64), nullable=False)
    data = Column(LargeBinary, nullable=False)
    updated_at = Column(DateTime, default=_now, nullable=False)


class WebAuthnCredential(Base):
    """Biometric / passkey credentials (v3.0.0).

    One row per registered authenticator (fingerprint / Face ID).
    Only the public key is stored — no biometric data ever leaves
    the user's device. A separate table so existing databases gain
    it automatically via create_all — no migration needed.
    """
    __tablename__ = "webauthn_credentials"
    credential_id = Column(String(255), primary_key=True)  # base64url
    username = Column(String(64), ForeignKey("users.username"),
                      nullable=False)
    public_key = Column(Text, nullable=False)  # DER SPKI, base64
    algorithm = Column(Integer, nullable=False)  # COSE alg: -7 / -257
    sign_count = Column(Integer, default=0, nullable=False)
    transports = Column(Text, nullable=True)  # JSON list
    name = Column(String(100), default="")
    created_at = Column(DateTime, default=_now, nullable=False)


class FilePin(Base):
    """Pinned (favourite) files (v4.8.0) — one row per pinned file.

    A separate table (not a column on files) so existing databases
    gain it automatically via create_all — no migration needed.
    Deleting a file deletes its pin row (routes/files.py).
    """
    __tablename__ = "file_pins"
    file_id = Column(String(32), ForeignKey("files.file_id"),
                     primary_key=True)
    owner = Column(String(64), ForeignKey("users.username"),
                   nullable=False)
    pinned_at = Column(DateTime, default=_now, nullable=False)


def init_db() -> None:
    """Create all tables if they do not exist yet."""
    STORAGE_DIR.mkdir(parents=True, exist_ok=True)
    Base.metadata.create_all(bind=engine)


def get_db():
    """FastAPI dependency — one session per request."""
    init_db()
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def db_session():
    """Plain (non-FastAPI) session, for scripts and tests."""
    init_db()
    return SessionLocal()
