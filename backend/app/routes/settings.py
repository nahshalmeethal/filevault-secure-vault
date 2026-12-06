"""Appearance settings (v2.2.0) + profile photo (v2.3.0).

GET /api/settings/appearance  (JWT) -> the user's saved look, or the
                                 defaults when nothing is saved yet
PUT /api/settings/appearance  (JWT) -> save a look; only validated
                                 values are stored, anything else is
                                 rejected with a clear message
POST /api/settings/avatar     (JWT) -> upload a profile photo
                                 (multipart "avatar", image only,
                                 max 2 MB); stored per user
GET  /api/settings/avatar     (JWT) -> the user's photo bytes, or 404
                                 when none is set

Settings:
  theme            "dark" | "light" | "system"   (default "dark")
  accent           hex colour "#rrggbb"          (default "#5b8cff")
  app_name         1–40 chars                    (default "FileVault")
  welcome_message  0–200 chars                   (default tagline)
  density          "comfortable" | "compact"     (default "comfortable")

The default look is the current black/minimal FileVault look, so
nothing changes for users who never touch the panel. The frontend
also keeps a localStorage copy so the look applies before login.
"""
import json
import re

from fastapi import APIRouter, Depends, File, HTTPException, Response, \
    UploadFile, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core import security
from ..core.database import AppearanceSettings, UserAvatar, get_db

router = APIRouter()

DEFAULT_APPEARANCE = {
    "theme": "dark",
    "accent": "#5b8cff",
    "app_name": "FileVault",
    "welcome_message": "AES-256-GCM encrypted file vault — "
                       "your files, your password.",
    "density": "comfortable",
}

_THEMES = {"dark", "light", "system"}
_DENSITIES = {"comfortable", "compact"}
_HEX_RE = re.compile(r"^#[0-9a-fA-F]{6}$")


class AppearanceRequest(BaseModel):
    theme: str | None = None
    accent: str | None = None
    app_name: str | None = None
    welcome_message: str | None = None
    density: str | None = None


def validate_appearance(values: dict) -> dict:
    """Merge onto the defaults, rejecting anything invalid."""
    out = dict(DEFAULT_APPEARANCE)
    out.update({k: v for k, v in values.items() if v is not None})
    if out["theme"] not in _THEMES:
        raise ValueError("Theme must be dark, light or system.")
    if not _HEX_RE.match(out["accent"] or ""):
        raise ValueError("Accent must be a hex colour like #5b8cff.")
    out["accent"] = out["accent"].lower()
    name = (out["app_name"] or "").strip()
    if not 1 <= len(name) <= 40:
        raise ValueError("App name must be 1–40 characters.")
    out["app_name"] = name
    msg = out["welcome_message"] or ""
    if len(msg) > 200:
        raise ValueError("Welcome message must be 200 characters or less.")
    out["welcome_message"] = msg
    if out["density"] not in _DENSITIES:
        raise ValueError("Density must be comfortable or compact.")
    return out


def _row(username: str, db: Session) -> AppearanceSettings | None:
    return db.get(AppearanceSettings, username)


@router.get("/appearance")
def get_appearance(current: dict = Depends(security.get_current_user),
                   db: Session = Depends(get_db)):
    row = _row(current["username"], db)
    if row is None:
        return dict(DEFAULT_APPEARANCE)
    try:
        saved = json.loads(row.settings)
    except (json.JSONDecodeError, TypeError):
        saved = {}
    return validate_appearance(saved)


@router.put("/appearance")
def put_appearance(body: AppearanceRequest,
                   current: dict = Depends(security.get_current_user),
                   db: Session = Depends(get_db)):
    try:
        saved = validate_appearance(body.model_dump())
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    row = _row(current["username"], db)
    if row is None:
        row = AppearanceSettings(username=current["username"],
                                 settings=json.dumps(saved))
        db.add(row)
    else:
        row.settings = json.dumps(saved)
    db.commit()
    return saved


# --- Profile photo (v2.3.0) -------------------------------------------
MAX_AVATAR_BYTES = 2 * 1024 * 1024  # 2 MB
_AVATAR_TYPES = {
    "image/png": b"\x89PNG",
    "image/jpeg": b"\xff\xd8\xff",
    "image/gif": b"GIF8",
    "image/webp": b"RIFF",
}


def _check_avatar(data: bytes, content_type: str) -> str:
    """Accept an image only: right type AND matching magic bytes."""
    ctype = (content_type or "").split(";")[0].strip().lower()
    magic = _AVATAR_TYPES.get(ctype)
    if magic is None or not data.startswith(magic):
        raise ValueError(
            "Avatar must be a PNG, JPEG, GIF or WebP image.")
    if ctype == "image/webp" and data[8:12] != b"WEBP":
        raise ValueError(
            "Avatar must be a PNG, JPEG, GIF or WebP image.")
    return ctype


@router.post("/avatar")
async def upload_avatar(
        avatar: UploadFile = File(...),
        current: dict = Depends(security.get_current_user),
        db: Session = Depends(get_db)):
    """Upload a profile photo — image only, max 2 MB.

    Stored per user in the database, replacing any previous photo.
    Returns the saved size and type; the photo is shown as a small
    round avatar in the top bar and in Settings.
    """
    data = await avatar.read()
    if len(data) > MAX_AVATAR_BYTES:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Avatar must be 2 MB or less.")
    try:
        ctype = _check_avatar(data, avatar.content_type or "")
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    row = db.get(UserAvatar, current["username"])
    if row is None:
        row = UserAvatar(username=current["username"],
                         content_type=ctype, data=data)
        db.add(row)
    else:
        row.content_type = ctype
        row.data = data
    db.commit()
    return {"detail": "Avatar saved.", "content_type": ctype,
            "size": len(data)}


@router.get("/avatar")
def get_avatar(current: dict = Depends(security.get_current_user),
               db: Session = Depends(get_db)):
    """Fetch the user's profile photo bytes (404 when none is set)."""
    row = db.get(UserAvatar, current["username"])
    if row is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="No avatar set.")
    return Response(content=row.data, media_type=row.content_type)
