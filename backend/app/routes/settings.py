"""Appearance settings (v2.2.0) — the website is fully customizable.

GET /api/settings/appearance  (JWT) -> the user's saved look, or the
                                 defaults when nothing is saved yet
PUT /api/settings/appearance  (JWT) -> save a look; only validated
                                 values are stored, anything else is
                                 rejected with a clear message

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

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core import security
from ..core.database import AppearanceSettings, get_db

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
