"""VAULT API — FastAPI entry point (v5.0.3).

v5.0.0 — major redesign: one cohesive app shell (Home / Files /
  Upload / Shared / Activity / Settings / About), unified
  selection toolbar, file detail drawer, toasts and in-app
  dialogs instead of browser prompt/confirm, a landing page
  that presents the whole product, and GET /api/files/shares
  for the Shared view (per-file share list now truly per-file).
  Backend API contracts otherwise unchanged.

v3.0.0 — full React frontend + browser biometric unlock + R2 storage:
  - The web frontend is now a React app (frontend/src/, built with
    esbuild to frontend/dist/bundle.js and served by this same
    FastAPI process — no separate server, no Node runtime in
    production). Same jet black + gold armor look, same features.
  - Browser biometric unlock (WebAuthn passkeys): register a
    fingerprint / Face ID credential in Settings > Security, then
    unlock with it from the login page. Password login always
    works, and the option hides when the device/browser has no
    WebAuthn support. See core/webauthn.py, routes/webauthn.py.
    2FA still works alongside passkeys.
  - Cloudflare R2 object storage (S3-compatible) for file blobs:
    set FILEVAULT_R2_ENDPOINT, FILEVAULT_R2_BUCKET,
    FILEVAULT_R2_ACCESS_KEY_ID and FILEVAULT_R2_SECRET_ACCESS_KEY
    and new uploads go to R2 (already AES-256-GCM encrypted);
    without them blobs stay on local disk, and blobs already on
    disk stay readable after R2 is switched on. See
    core/blobstore.py.

v2.6.0 — storage usage indicator:
  - GET /api/files/usage reports the logged-in user's file
    count, current-version bytes, total versions, all-version
    bytes and a per-category breakdown.

v2.5.0 — human check removed + permanent storage:
  - No human verification anywhere: no challenge endpoint,
    no box on register/login. Register and login
    work with username + password only (rate limiting and the
    in-app firewall still apply).
  - Accounts live in the database: SQLite by default, or Postgres
    when FILEVAULT_DATABASE_URL is set. On Render free, set a
    real Postgres URL or accounts are lost on redeploy — the
    local disk is temporary. File blobs still live on disk under
    storage/files/.

v2.4.0 — jet black + gold armor redesign (Look A, chosen by Nahshal):
  - Brand is VAULT, full caps, centred, with a gold shield mark.
    Jet black (#000) + gold (#c9a227) is the default look; blue is
    no longer the default accent (still a choice in Customize).
  - Armor feel: matte black plates with a gold top rule, strong
    gold Log in button, one grid — same widths, heights and gaps
    on every page, everything aligned (see frontend/styles/app.css).
  - Same multi-page structure as v2.3.0; all features unchanged.

v2.3.0 — minimal multi-page frontend redesign:
  - Landing page is just a login page: app name, username,
    password, Log in / Register. Nothing else.
  - Register is its own page (username, password rules checklist,
    back to log in). After registering you return to the login page.
  - Dashboard after login (2FA on its own minimal screen when on):
    slim top bar with a Menu button — Customize, Recently added
    files, All files, Upload, Settings, Log out. "Recently added
    files" drops down over the main page and closing it returns to
    the upload view. Default dashboard view is one calm drop zone.
    Settings is its own page.
  - Design: big bold type as the main element, numbered sections
    (01 Upload, 02 Recently uploaded, 03 All files, 04 Settings),
    lots of empty space, one accent, no gradients, no shadows,
    no emoji in the UI. Dark minimal by default; appearance
    customization from v2.2.0 still works from Settings.
  - Backend: POST /api/auth/change-username (username change;
    a freed name can be taken again since v2.5.0) and POST/GET
    /api/settings/avatar (profile photo) are new in v2.3.0.

v2.3.1 — SQL schema + shell scripts + README fixes:
  - backend/sql/schema.sql mirrors database.py (all 7 tables).
  - scripts/start.sh and scripts/test.sh (Shell) for setup, start
    and tests. README reviewed line by line and fixed.

v2.2.0 — optional 2FA + fully customizable website + account rules
+ bot check + unlimited uploads:
  - 2FA is OPTIONAL and OFF by default. Login with 2FA off is just
    password -> JWT. With 2FA on, password -> 5-minute challenge
    token -> TOTP/backup code -> JWT. GET /api/auth/2fa/status.
    Disable with password OR a TOTP code. See routes/auth.py.
  - Fully customizable website: theme (dark/light/system), accent
    colour, app name, welcome message, layout density — saved per
    user at /api/settings/appearance, CSS variables drive the site.
  - Username rules: 3–30 chars, letters/numbers/_/. only, unique
    case-insensitively; GET /api/auth/username-available.
    Password rules: 8+ chars, a letter, a number, a special char.
    Both enforced server-side at register + password change.
  - Uploads: ANY file type, UNLIMITED number of files per user.
    Per-file size limit is now 1 GB by default
    (FILEVAULT_MAX_UPLOAD_MB, default 1024, configurable).
  - Multi-file upload: pick/drop many files at once, one
    "Upload all", per-file done/failed — POST /api/files/upload-many.
  - In-app firewall: IP blocklist, auto-block after abuse
    (20 failed logins / 50 rate-limit hits in 10 min -> 1 hour),
    optional allow list, blocked attempts in the audit log.
    UFW rules for self-hosting in DEPLOYMENT.md.

v2.1.0 — backend hardening + free hosting ready:
  - Security headers on every response (HSTS, nosniff, frame deny,
    referrer, CSP) — see core/headers.py
  - Rate limiting on auth endpoints and share downloads — see
    core/ratelimit.py
  - Production needs a real JWT secret: FILEVAULT_ENV=production
    with no (or a short) FILEVAULT_JWT_SECRET fails startup
  - CORS locked to FILEVAULT_ALLOWED_ORIGINS (no wildcard)
  - Client-side WebCrypto encryption is now the DEFAULT for uploads
    in the web frontend; server-side encryption is the fallback
  - Optional Postgres: set FILEVAULT_DATABASE_URL (SQLite default)
  - Deployment files: Dockerfile, docker-compose.yml (Caddy),
    render.yaml, fly.toml — see DEPLOYMENT.md

Run:  uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
Docs: http://127.0.0.1:8000/docs
"""
from pathlib import Path

import jwt
from fastapi import FastAPI, Query, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.blobstore import backend_name as blob_backend_name
from app.core.config import (
    ALLOWED_ORIGINS, JWT_ALGORITHM, JWT_SECRET,
    validate_production_config,
)
from app.core.database import db_session, init_db
from app.core.firewall import FirewallMiddleware
from app.core.headers import SecurityHeadersMiddleware
from app.core.security import get_user
from app.core.sync import manager
from app.routes import auth, files, settings, shares, webauthn

# Fail fast in production with a missing or weak JWT secret, before
# the server starts accepting requests.
validate_production_config()

VERSION = "5.0.3"

app = FastAPI(
    title="VAULT API",
    description="Secure file vault backend with AES-256-GCM encryption",
    version=VERSION,
)

# Firewall first — blocked IPs never reach a route. Then security
# headers on every response (API + web frontend).
app.add_middleware(FirewallMiddleware)
app.add_middleware(SecurityHeadersMiddleware)

# CORS — only the exact origins in FILEVAULT_ALLOWED_ORIGINS.
# No wildcard anywhere, in any environment.
app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(webauthn.router, prefix="/api/auth/webauthn",
                   tags=["webauthn"])
app.include_router(files.router, prefix="/api/files", tags=["files"])
app.include_router(settings.router, prefix="/api/settings",
                   tags=["settings"])
app.include_router(shares.router, tags=["shares"])


@app.on_event("startup")
def _startup():
    init_db()


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "filevault", "version": VERSION,
            "blob_storage": blob_backend_name()}


@app.websocket("/ws")
async def websocket_endpoint(ws: WebSocket, token: str = Query("")):
    """Real-time sync (Enhancement 6). Connect with ?token=<JWT>.

    The server sends {"type": "file_changed", "action": ..., ...}
    whenever one of your files is uploaded, deleted, restored or
    shared. No messages are sent from the client.
    """
    username = None
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        username = payload.get("sub")
    except Exception:
        username = None
    if not username:
        await ws.close(code=1008)
        return
    db = db_session()
    try:
        if get_user(username, db) is None:
            await ws.close(code=1008)
            return
    finally:
        db.close()
    await manager.connect(username, ws)
    try:
        while True:
            # Keep the connection open; clients do not send messages.
            await ws.receive_text()
    except WebSocketDisconnect:
        manager.disconnect(username, ws)
    except Exception:
        manager.disconnect(username, ws)


# Web frontend (frontend/index.html etc.). Served last so
# /api/* and /docs keep working.
FRONTEND_DIR = Path(__file__).resolve().parents[2] / "frontend"
if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True),
               name="frontend")
