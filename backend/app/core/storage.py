"""Metadata, versions, shares and audit-log storage — database backed.

Enhancement 2: metadata, users and audit records live in SQLite
(see core/database.py) instead of the v1.1.0 JSON files. Encrypted
blobs still live on disk under storage/files/.

Public helpers keep the v1.1.0 names (save_metadata, get_metadata,
list_metadata, delete_metadata, audit) so the file routes change
as little as possible, plus new helpers for versions, shares and
audit listing.
"""
import secrets
import uuid
from datetime import datetime

from sqlalchemy.orm import Session

from .config import FILES_DIR
from .database import (
    AuditLog, File, FilePin, FileVersion, ShareLink, db_session,
    init_db,
)

SAFE_META_FIELDS = (
    "file_id", "owner", "filename", "size", "content_type",
    "label", "category", "notes", "created_at", "current_version",
    "client_encrypted", "pinned",
)


def new_file_id() -> str:
    return uuid.uuid4().hex[:16]


def new_share_token() -> str:
    return secrets.token_hex(16)


def _meta_dict(f: File, pinned: bool = False) -> dict:
    created = f.created_at
    return {
        "file_id": f.file_id,
        "owner": f.owner,
        "filename": f.filename,
        "size": f.size,
        "content_type": f.content_type,
        "label": f.label,
        "category": f.category,
        "notes": f.notes,
        "created_at": created.isoformat() if created else None,
        "current_version": f.current_version,
        "client_encrypted": bool(f.client_encrypted),
        "pinned": bool(pinned),
    }


# --- Files -------------------------------------------------------------

def save_metadata(meta: dict, db: Session | None = None) -> dict:
    """Create (or update) a File row from a metadata dict."""
    close = False
    if db is None:
        db = db_session()
        close = True
    try:
        f = db.get(File, meta["file_id"])
        if f is None:
            f = File(file_id=meta["file_id"])
            db.add(f)
        for key in ("owner", "filename", "size", "content_type", "label",
                    "category", "notes", "client_encrypted"):
            if key in meta:
                setattr(f, key, meta[key])
        if meta.get("created_at"):
            try:
                f.created_at = datetime.fromisoformat(meta["created_at"])
            except (ValueError, TypeError):
                pass
        db.commit()
        db.refresh(f)
        return _meta_dict(f)
    finally:
        if close:
            db.close()


def get_metadata(file_id: str, db: Session | None = None) -> dict | None:
    close = False
    if db is None:
        db = db_session()
        close = True
    try:
        f = db.get(File, file_id)
        if f is None:
            return None
        return _meta_dict(f, pinned=db.get(FilePin, file_id) is not None)
    finally:
        if close:
            db.close()


def list_metadata(owner: str, db: Session | None = None) -> list[dict]:
    close = False
    if db is None:
        db = db_session()
        close = True
    try:
        rows = (
            db.query(File).filter(File.owner == owner)
            .order_by(File.created_at.desc()).all()
        )
        pinned_ids = {
            p.file_id for p in
            db.query(FilePin).filter(FilePin.owner == owner).all()
        }
        return [_meta_dict(f, pinned=f.file_id in pinned_ids)
                for f in rows]
    finally:
        if close:
            db.close()


def usage(owner: str, db: Session | None = None) -> dict:
    """Storage usage for one owner (v2.6.0).

    file_count / total_bytes cover the current version of each file;
    total_versions / total_version_bytes cover every stored version,
    so old versions count towards the space the vault uses.
    """
    close = False
    if db is None:
        db = db_session()
        close = True
    try:
        files = db.query(File).filter(File.owner == owner).all()
        file_ids = [f.file_id for f in files]
        versions = (
            db.query(FileVersion)
            .filter(FileVersion.file_id.in_(file_ids)).all()
            if file_ids else []
        )
        by_category: dict[str, dict] = {}
        for f in files:
            cat = f.category or "Uncategorized"
            entry = by_category.setdefault(cat, {"files": 0, "bytes": 0})
            entry["files"] += 1
            entry["bytes"] += f.size or 0
        return {
            "file_count": len(files),
            "total_bytes": sum(f.size or 0 for f in files),
            "total_versions": len(versions),
            "total_version_bytes": sum(v.size or 0 for v in versions),
            "by_category": by_category,
        }
    finally:
        if close:
            db.close()


def insights(owner: str, db: Session | None = None) -> dict:
    """Vault insights for one owner (v5.0.3).

    Plain-English organisation facts for the Home view, computed
    from metadata only (never file contents or passwords):
    largest file, files still missing a category/label/notes,
    pinned and browser-encrypted counts, how much space old
    versions use, and active share links. Owner-scoped: another
    user's files and shares never appear.
    """
    close = False
    if db is None:
        db = db_session()
        close = True
    try:
        files = db.query(File).filter(File.owner == owner).all()
        file_ids = [f.file_id for f in files]
        versions = (
            db.query(FileVersion)
            .filter(FileVersion.file_id.in_(file_ids)).all()
            if file_ids else []
        )
        current_bytes = sum(f.size or 0 for f in files)
        version_bytes = sum(v.size or 0 for v in versions)
        versions_per_file: dict[str, int] = {}
        for v in versions:
            versions_per_file[v.file_id] = (
                versions_per_file.get(v.file_id, 0) + 1)
        largest = max(files, key=lambda f: f.size or 0, default=None)
        return {
            "file_count": len(files),
            "largest_file": (
                {"file_id": largest.file_id,
                 "filename": largest.filename,
                 "size": largest.size or 0}
                if largest is not None else None),
            "uncategorised_count": sum(
                1 for f in files if not (f.category or "").strip()),
            "unlabelled_count": sum(
                1 for f in files if not (f.label or "").strip()),
            "without_notes_count": sum(
                1 for f in files if not (f.notes or "").strip()),
            "pinned_count": db.query(FilePin).filter(
                FilePin.owner == owner).count(),
            "browser_encrypted_count": sum(
                1 for f in files if f.client_encrypted),
            "files_with_old_versions": sum(
                1 for n in versions_per_file.values() if n > 1),
            "old_version_bytes": max(0, version_bytes - current_bytes),
            "active_share_count": db.query(ShareLink).filter(
                ShareLink.owner == owner,
                ShareLink.is_active.is_(True)).count(),
        }
    finally:
        if close:
            db.close()


def find_by_filename(owner: str, filename: str,
                     db: Session) -> File | None:
    return (
        db.query(File)
        .filter(File.owner == owner, File.filename == filename)
        .first()
    )


def set_pinned(file_id: str, owner: str, pinned: bool,
               db: Session) -> bool:
    """Pin/unpin a file (v4.8.0). Idempotent; returns pinned state."""
    pin = db.get(FilePin, file_id)
    if pinned and pin is None:
        db.add(FilePin(file_id=file_id, owner=owner))
        db.commit()
    elif not pinned and pin is not None:
        db.delete(pin)
        db.commit()
    return pinned


def delete_metadata(file_id: str, db: Session | None = None) -> None:
    close = False
    if db is None:
        db = db_session()
        close = True
    try:
        pin = db.get(FilePin, file_id)
        if pin is not None:
            db.delete(pin)
        f = db.get(File, file_id)
        if f is not None:
            db.delete(f)
        db.commit()
    finally:
        if close:
            db.close()


# --- Versions (Enhancement 5) ----------------------------------------

def add_version(file_id: str, version: int, blob_name: str, size: int,
                db: Session) -> dict:
    v = FileVersion(file_id=file_id, version=version,
                    blob_name=blob_name, size=size)
    db.add(v)
    db.commit()
    db.refresh(v)
    return {
        "version": v.version, "size": v.size,
        "created_at": v.created_at.isoformat() if v.created_at else None,
    }


def list_versions(file_id: str, db: Session) -> list[dict]:
    rows = (
        db.query(FileVersion).filter(FileVersion.file_id == file_id)
        .order_by(FileVersion.version).all()
    )
    return [{
        "version": v.version, "size": v.size,
        "created_at": v.created_at.isoformat() if v.created_at else None,
    } for v in rows]


def get_version(file_id: str, version: int, db: Session) -> FileVersion | None:
    return (
        db.query(FileVersion)
        .filter(FileVersion.file_id == file_id,
                FileVersion.version == version).first()
    )


def blob_path_for(file_id: str, version: int, db: Session) -> str | None:
    v = get_version(file_id, version, db)
    return str(FILES_DIR / v.blob_name) if v else None


# --- Shares (Enhancement 3) ------------------------------------------

def save_share(share: ShareLink, db: Session) -> ShareLink:
    db.add(share)
    db.commit()
    db.refresh(share)
    return share


def get_share(token: str, db: Session) -> ShareLink | None:
    return db.get(ShareLink, token)


def list_shares(owner: str, db: Session,
                file_id: str | None = None) -> list[dict]:
    """Share links for one owner (v5.0.0: optionally one file).

    Each row carries the file's current filename so the Shared
    view can label links without a second request. Before v5
    the per-file endpoint returned every share the user owned;
    passing file_id now filters to that file only.
    """
    query = db.query(ShareLink).filter(ShareLink.owner == owner)
    if file_id:
        query = query.filter(ShareLink.file_id == file_id)
    rows = query.order_by(ShareLink.created_at.desc()).all()
    names = {f.file_id: f.filename for f in
             db.query(File).filter(File.owner == owner).all()}
    out = []
    for s in rows:
        out.append({
            "token": s.token,
            "file_id": s.file_id,
            "filename": names.get(s.file_id, ""),
            "expires_at": s.expires_at.isoformat() if s.expires_at else None,
            "download_count": s.download_count,
            "is_active": bool(s.is_active),
            "created_at": s.created_at.isoformat() if s.created_at else None,
            "url": f"/s/{s.token}",
        })
    return out


# --- Audit log ---------------------------------------------------------

def audit(action: str, username: str, file_id: str | None = None,
          detail: str = "", db: Session | None = None) -> None:
    """Append one audit record (upload / download / delete / login ...)."""
    close = False
    if db is None:
        db = db_session()
        close = True
    try:
        db.add(AuditLog(action=action, user=username,
                        file_id=file_id, detail=detail))
        db.commit()
    finally:
        if close:
            db.close()


def list_audit(username: str, db: Session, limit: int = 100) -> list[dict]:
    rows = (
        db.query(AuditLog).filter(AuditLog.user == username)
        .order_by(AuditLog.id.desc()).limit(limit).all()
    )
    return [{
        "timestamp": r.timestamp.isoformat() if r.timestamp else None,
        "action": r.action, "user": r.user,
        "file_id": r.file_id, "detail": r.detail,
    } for r in rows]


# Make sure tables exist on import (safe for scripts too).
init_db()
