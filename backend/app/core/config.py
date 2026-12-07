"""Configuration for the FileVault backend (v2.1.0).

All settings have safe defaults for local development and can be
overridden with environment variables. Never commit a real JWT secret
or real credentials — set FILEVAULT_JWT_SECRET in the environment.

Environment variables:
  FILEVAULT_ENV            "development" (default) or "production"
  FILEVAULT_JWT_SECRET     JWT signing secret (required, 32+ chars,
                           in production — see validate_production_config)
  FILEVAULT_STORAGE        storage dir (default: backend/storage)
  FILEVAULT_DATABASE_URL   database URL (default: SQLite file in
                           storage; set to a postgres:// URL to use
                           Postgres — needs psycopg, see requirements)
  FILEVAULT_ALLOWED_ORIGINS comma-separated CORS origins (default:
                           http://127.0.0.1:8000, http://localhost:8000)
  FILEVAULT_MAX_UPLOAD_MB  max upload size in MB (default: 1024 = 1 GB)
  FILEVAULT_RATE_LIMIT_AUTH_PER_MINUTE   login/register/2FA limit
                           per IP per minute (default: 10)
  FILEVAULT_RATE_LIMIT_SHARE_PER_MINUTE  share download limit
                           per IP per minute (default: 20)
  FILEVAULT_BLOCKED_IPS   comma-separated IPs that always get 403
  FILEVAULT_ALLOWED_IPS   comma-separated IPs; when set, ONLY these
                           IPs can reach the API. See core/firewall.py.
  FILEVAULT_FIREWALL_BLOCK_SECONDS  auto-block duration (default 3600)
  FILEVAULT_FIREWALL_WINDOW_SECONDS abuse window (default 600)
  FILEVAULT_FIREWALL_FAILED_LOGIN_LIMIT  failed logins in the window
                           that trigger an auto-block (default 20)
  FILEVAULT_FIREWALL_RATE_LIMIT_HITS  rate-limit hits in the window
                           that trigger an auto-block (default 50)
  FILEVAULT_R2_ENDPOINT    Cloudflare R2 S3 endpoint (v3.0.0, optional)
  FILEVAULT_R2_BUCKET      R2 bucket name (v3.0.0, optional)
  FILEVAULT_R2_ACCESS_KEY_ID / FILEVAULT_R2_SECRET_ACCESS_KEY
                           R2 credentials (v3.0.0, optional)
                           All four must be set for R2 to be used;
                           otherwise file blobs stay on local disk.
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

# Environment: "development" (default) or "production"
ENV = os.environ.get("FILEVAULT_ENV", "development").strip().lower()
IS_PRODUCTION = ENV == "production"

# JWT (Enhancement 1 — user authentication)
DEV_JWT_SECRET = "dev-only-change-me-in-production"
JWT_SECRET = os.environ.get("FILEVAULT_JWT_SECRET", DEV_JWT_SECRET)
JWT_ALGORITHM = "HS256"
JWT_EXPIRE_MINUTES = 60 * 24  # 24 hours

# Password hashing (user accounts) — PBKDF2-HMAC-SHA256
USER_PBKDF2_ITERATIONS = 600_000
# File encryption key derivation — PBKDF2-HMAC-SHA256
FILE_PBKDF2_ITERATIONS = 200_000

# Database — SQLite by default; set FILEVAULT_DATABASE_URL to a
# postgres:// URL to use Postgres instead (see core/database.py).
DATABASE_URL = os.environ.get("FILEVAULT_DATABASE_URL", "")

# CORS — only the exact origins listed here are allowed. In
# production there is no wildcard: set FILEVAULT_ALLOWED_ORIGINS to
# your real frontend origin, e.g. https://vault.example.com
_default_origins = "http://127.0.0.1:8000,http://localhost:8000"
ALLOWED_ORIGINS = [
    o.strip() for o in
    os.environ.get("FILEVAULT_ALLOWED_ORIGINS", _default_origins).split(",")
    if o.strip()
]

# Upload limits
MAX_UPLOAD_MB = int(os.environ.get("FILEVAULT_MAX_UPLOAD_MB", "1024"))
MAX_UPLOAD_BYTES = MAX_UPLOAD_MB * 1024 * 1024

# Rate limits (per IP, per minute)
RATE_LIMIT_AUTH_PER_MINUTE = int(
    os.environ.get("FILEVAULT_RATE_LIMIT_AUTH_PER_MINUTE", "10"))
RATE_LIMIT_SHARE_PER_MINUTE = int(
    os.environ.get("FILEVAULT_RATE_LIMIT_SHARE_PER_MINUTE", "20"))

def _ip_list(value: str) -> list:
    return [ip.strip() for ip in value.split(",") if ip.strip()]


# In-app firewall (v2.2.0) — see core/firewall.py. In-memory per
# process; multi-worker deployments need a proxy-level firewall.
BLOCKED_IPS = _ip_list(os.environ.get("FILEVAULT_BLOCKED_IPS", ""))
ALLOWED_IPS = _ip_list(os.environ.get("FILEVAULT_ALLOWED_IPS", ""))
FIREWALL_BLOCK_SECONDS = int(
    os.environ.get("FILEVAULT_FIREWALL_BLOCK_SECONDS", "3600"))
FIREWALL_WINDOW_SECONDS = int(
    os.environ.get("FILEVAULT_FIREWALL_WINDOW_SECONDS", "600"))
FIREWALL_FAILED_LOGIN_LIMIT = int(
    os.environ.get("FILEVAULT_FIREWALL_FAILED_LOGIN_LIMIT", "20"))
FIREWALL_RATE_LIMIT_HITS = int(
    os.environ.get("FILEVAULT_FIREWALL_RATE_LIMIT_HITS", "50"))

for _d in (FILES_DIR, METADATA_DIR, AUDIT_DIR):  # METADATA_DIR/AUDIT_DIR kept for migration only
    _d.mkdir(parents=True, exist_ok=True)


# Object storage (v3.0.0) — Cloudflare R2, S3-compatible. All four
# variables must be set for R2 to be used; when any is missing the
# app keeps storing encrypted blobs on local disk (FILES_DIR), so
# it works with no R2 account at all. Blobs already on local disk
# stay readable after R2 is switched on (see core/blobstore.py).
R2_ENDPOINT = os.environ.get("FILEVAULT_R2_ENDPOINT", "").strip()
R2_BUCKET = os.environ.get("FILEVAULT_R2_BUCKET", "").strip()
R2_ACCESS_KEY_ID = os.environ.get("FILEVAULT_R2_ACCESS_KEY_ID", "").strip()
R2_SECRET_ACCESS_KEY = os.environ.get(
    "FILEVAULT_R2_SECRET_ACCESS_KEY", "").strip()
R2_ENABLED = bool(R2_ENDPOINT and R2_BUCKET and R2_ACCESS_KEY_ID
                  and R2_SECRET_ACCESS_KEY)


def validate_production_config() -> None:
    """Fail fast in production with a weak or missing JWT secret.

    Called once at startup (app/main.py). In development the dev
    default is allowed so the app just runs locally.
    """
    if not IS_PRODUCTION:
        return
    if not JWT_SECRET or JWT_SECRET == DEV_JWT_SECRET:
        raise RuntimeError(
            "FILEVAULT_ENV=production but FILEVAULT_JWT_SECRET is not set. "
            "Set a long random secret, e.g. "
            "FILEVAULT_JWT_SECRET=$(python3 -c "
            "\"import secrets; print(secrets.token_hex(32))\")")
    if len(JWT_SECRET) < 32:
        raise RuntimeError(
            "FILEVAULT_JWT_SECRET must be at least 32 characters in "
            "production.")
    if "*" in ALLOWED_ORIGINS:
        raise RuntimeError(
            "FILEVAULT_ALLOWED_ORIGINS must not contain '*' in production.")
