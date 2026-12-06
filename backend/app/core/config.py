"""Configuration for the FileVault backend.

All settings have safe defaults for local development and can be
overridden with environment variables. Never commit a real JWT secret
or real credentials — set FILEVAULT_JWT_SECRET in the environment.
"""
import os
from pathlib import Path

# backend/app/core/config.py -> backend/ is the project root for storage
BASE_DIR = Path(__file__).resolve().parents[2]
STORAGE_DIR = Path(os.environ.get("FILEVAULT_STORAGE", BASE_DIR / "storage"))
FILES_DIR = STORAGE_DIR / "files"
METADATA_DIR = STORAGE_DIR / "metadata"
AUDIT_DIR = STORAGE_DIR / "audit"
USERS_FILE = STORAGE_DIR / "users.json"  # legacy v1.1.0 file, kept only for migration
DATABASE_FILE = STORAGE_DIR / "filevault.db"

# JWT (Enhancement 1 — user authentication)
JWT_SECRET = os.environ.get("FILEVAULT_JWT_SECRET", "dev-only-change-me-in-production")
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_MINUTES = 60 * 24  # 24 hours

# Password hashing (user accounts) — PBKDF2-HMAC-SHA256
USER_PBKDF2_ITERATIONS = 600_000
# File encryption key derivation — PBKDF2-HMAC-SHA256
FILE_PBKDF2_ITERATIONS = 200_000

# Upload limits
MAX_UPLOAD_BYTES = 100 * 1024 * 1024  # 100 MB

for _d in (FILES_DIR, METADATA_DIR, AUDIT_DIR):  # METADATA_DIR/AUDIT_DIR kept for migration only
    _d.mkdir(parents=True, exist_ok=True)
