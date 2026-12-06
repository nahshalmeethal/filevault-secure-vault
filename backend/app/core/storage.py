"""Metadata and audit-log storage (JSON file store).

File metadata lives in backend/storage/metadata/<file_id>.json and
the audit trail in backend/storage/audit/audit.jsonl (one JSON object
per line). Enhancement 2 will move this to a database; the function
names are deliberately database-shaped so that swap is small.
"""
import json
import uuid
from datetime import datetime, timezone
from pathlib import Path

from .config import AUDIT_DIR, METADATA_DIR

SAFE_META_FIELDS = (
    "file_id", "owner", "filename", "size", "content_type",
    "label", "category", "notes", "created_at",
)


def new_file_id() -> str:
    return uuid.uuid4().hex[:16]


def _meta_path(file_id: str) -> Path:
    return METADATA_DIR / f"{file_id}.json"


def save_metadata(meta: dict) -> dict:
    _meta_path(meta["file_id"]).write_text(
        json.dumps(meta, indent=2), encoding="utf-8"
    )
    return meta


def get_metadata(file_id: str) -> dict | None:
    path = _meta_path(file_id)
    if not path.exists():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (json.JSONDecodeError, OSError):
        return None


def list_metadata(owner: str) -> list[dict]:
    out = []
    for path in sorted(METADATA_DIR.glob("*.json")):
        try:
            meta = json.loads(path.read_text(encoding="utf-8"))
        except (json.JSONDecodeError, OSError):
            continue
        if meta.get("owner") == owner:
            out.append({k: meta.get(k) for k in SAFE_META_FIELDS})
    out.sort(key=lambda m: m.get("created_at", ""), reverse=True)
    return out


def delete_metadata(file_id: str) -> None:
    _meta_path(file_id).unlink(missing_ok=True)


def audit(action: str, username: str, file_id: str | None = None,
          detail: str = "") -> None:
    """Append one audit record (upload / download / delete / login)."""
    record = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "action": action,
        "user": username,
        "file_id": file_id,
        "detail": detail,
    }
    with open(AUDIT_DIR / "audit.jsonl", "a", encoding="utf-8") as f:
        f.write(json.dumps(record) + "\n")
