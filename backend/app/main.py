"""FileVault API — FastAPI entry point (v2.0.0).

v2.0.0 completes every remaining enhancement:
  - Enhancement 2: SQLite database (SQLAlchemy) — users, files,
    versions, shares, audit log
  - Enhancement 3: password-protected share links (/s/<token>)
  - Enhancement 4: TOTP two-factor auth + backup codes
  - Enhancement 5: file versioning
  - Enhancement 6: real-time sync over WebSocket (/ws)
  - Enhancement 7: PWA installable on Android & iOS + Capacitor
    wrapper config in mobile/ (no native store build claimed)
  - Client-side WebCrypto encryption option in the frontend

Run:  uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
Docs: http://127.0.0.1:8000/docs
"""
from pathlib import Path

import jwt
from fastapi import FastAPI, Query, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.core.config import JWT_ALGORITHM, JWT_SECRET
from app.core.database import db_session, init_db
from app.core.security import get_user
from app.core.sync import manager
from app.routes import auth, files, shares

VERSION = "2.0.0"

app = FastAPI(
    title="FileVault API",
    description="Secure file vault backend with AES-256-GCM encryption",
    version=VERSION,
)

# CORS — locked to the local frontend by default. In production,
# list the exact origins instead of "*".
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://127.0.0.1:8000", "http://localhost:8000"],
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


# Minimal PWA frontend (frontend/index.html etc.). Served last so
# /api/* and /docs keep working.
FRONTEND_DIR = Path(__file__).resolve().parents[2] / "frontend"
if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True),
               name="frontend")
