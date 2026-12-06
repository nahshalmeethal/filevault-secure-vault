"""FileVault API — FastAPI entry point (v2.1.0).

v2.1.0 — backend hardening + free hosting ready:
  - Security headers on every response (HSTS, nosniff, frame deny,
    referrer, CSP) — see core/headers.py
  - Rate limiting on auth endpoints and share downloads — see
    core/ratelimit.py
  - Production needs a real JWT secret: FILEVAULT_ENV=production
    with no (or a short) FILEVAULT_JWT_SECRET fails startup
  - CORS locked to FILEVAULT_ALLOWED_ORIGINS (no wildcard)
  - Upload size limit is configurable (FILEVAULT_MAX_UPLOAD_MB,
    default 100 MB)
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

from app.core.config import (
    ALLOWED_ORIGINS, JWT_ALGORITHM, JWT_SECRET,
    validate_production_config,
)
from app.core.database import db_session, init_db
from app.core.headers import SecurityHeadersMiddleware
from app.core.security import get_user
from app.core.sync import manager
from app.routes import auth, files, shares

# Fail fast in production with a missing or weak JWT secret, before
# the server starts accepting requests.
validate_production_config()

VERSION = "2.1.0"

app = FastAPI(
    title="FileVault API",
    description="Secure file vault backend with AES-256-GCM encryption",
    version=VERSION,
)

# Security headers on every response (API + web frontend).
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
app.include_router(files.router, prefix="/api/files", tags=["files"])
app.include_router(shares.router, tags=["shares"])


@app.on_event("startup")
def _startup():
    init_db()


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "filevault", "version": VERSION}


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
