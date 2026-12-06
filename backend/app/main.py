"""FileVault API — FastAPI entry point (v1.1.0).

Day 1 (2026-12-07) completed the missing core that the original
repo only described in its README:
  - app.routes.files — upload / list / get / download / delete
  - app.routes.auth  — Enhancement 1, JWT user authentication
  - app.core.crypto  — AES-256-GCM file encryption, secure deletion
  - app.core.storage — file metadata + audit log (JSON file store;
                       Enhancement 2 moves this to a database)
  - frontend/        — minimal working PWA served from / (static files)

Run:  uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
Docs: http://127.0.0.1:8000/docs
"""
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.routes import auth, files

app = FastAPI(
    title="FileVault API",
    description="Secure file vault backend with AES-256-GCM encryption",
    version="1.1.0",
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


@app.get("/api/health")
def health():
    return {"status": "ok", "service": "filevault", "version": "1.1.0"}


# Minimal PWA frontend (frontend/index.html etc.). Served last so
# /api/* and /docs keep working.
FRONTEND_DIR = Path(__file__).resolve().parents[2] / "frontend"
if FRONTEND_DIR.exists():
    app.mount("/", StaticFiles(directory=FRONTEND_DIR, html=True),
               name="frontend")
