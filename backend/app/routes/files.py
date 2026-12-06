"""File routes — upload / list / download / delete / versions / shares.

Every route requires a JWT (Enhancement 1) and only ever returns or
touches files owned by the logged-in user.

Enhancement 5 — versioning: uploading a file with the same name as
an existing file adds a new version to that file instead of making
a second file. GET /{id}/versions lists versions, POST
/{id}/versions/{v}/download downloads one, POST
/{id}/versions/{v}/restore makes it the current version.

Enhancement 3 — sharing: POST /{id}/share creates a password
protected share link. The owner supplies the file password; the
server decrypts the file once and re-encrypts it with the share
password into a separate share blob, so the recipient only needs
the share password (see routes/shares.py for the public side).

Client-side encryption: uploads with ``client_encrypted=true`` are
already encrypted in the browser (WebCrypto, same salt|nonce|
ciphertext layout as the server). The server stores the blob as-is
and the download endpoint returns it untouched, so the browser can
decrypt it. Server-encrypted files are decrypted by the server as
in v1.1.0.

Upload: multipart file + file password (form field ``password``).
Download: POST /api/files/{file_id}/download {password} -> the
original file bytes. A wrong password (or a tampered blob) fails
with 400 — the GCM tag does not verify.
Delete: secure deletion — every version blob is overwritten with
random bytes before removal, and the action is written to the audit log.
"""
import re
from datetime import datetime, timedelta, timezone
from pathlib import Path

from fastapi import (
    APIRouter, Depends, File, Form, HTTPException, UploadFile, status,
)
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core import storage
from ..core.config import FILES_DIR, MAX_UPLOAD_BYTES, MAX_UPLOAD_MB
from ..core.crypto import decrypt_file_bytes, encrypt_file_bytes, secure_delete
from ..core.database import ShareLink, get_db
from ..core.security import get_current_user, hash_user_password
from ..core.sync import manager

router = APIRouter()

_SAFE_NAME = re.compile(r"[^A-Za-z0-9._\- ]+")


class DownloadRequest(BaseModel):
    password: str


class ShareRequest(BaseModel):
    password: str  # share password, 8+ chars
    file_password: str  # owner's file password, to decrypt the original
    expires_in_hours: int | None = None


def _safe_filename(name: str) -> str:
    name = _SAFE_NAME.sub("_", name).strip(" .")
    return name or "file"


def _blob_path(blob_name: str) -> Path:
    return FILES_DIR / blob_name


def _current_blob(file_id: str, db: Session):
    """(File row, FileVersion row, blob path) for the current version."""
    meta = storage.get_metadata(file_id, db)
    if meta is None:
        return None, None, None
    version = storage.get_version(file_id, meta["current_version"], db)
    if version is None:
        return meta, None, None
    return meta, version, _blob_path(version.blob_name)


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_file(
    file: UploadFile = File(...),
    password: str = Form(...),
    label: str = Form(""),
    category: str = Form(""),
    notes: str = Form(""),
    client_encrypted: bool = Form(False),
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if len(password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File password must be at least 8 characters.",
        )
    data = await file.read()
    if not data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty.",
        )
    if len(data) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail=f"File is larger than the {MAX_UPLOAD_MB} MB limit.",
        )
    filename = _safe_filename(file.filename or "file")
    existing = storage.find_by_filename(current["username"], filename, db)
    if existing is not None:
        # Enhancement 5: same name -> new version of the same file.
        file_id = existing.file_id
        version_no = existing.current_version + 1
        is_new = False
    else:
        file_id = storage.new_file_id()
        version_no = 1
        is_new = True
    blob_name = f"{file_id}_v{version_no}.enc"
    if client_encrypted:
        # Already encrypted in the browser — store as-is.
        blob = data
    else:
        blob = encrypt_file_bytes(data, password)
    _blob_path(blob_name).write_bytes(blob)
    if is_new:
        meta = storage.save_metadata({
            "file_id": file_id,
            "owner": current["username"],
            "filename": filename,
            "size": len(data),
            "content_type": file.content_type or "application/octet-stream",
            "label": label[:100],
            "category": category[:50],
            "notes": notes[:500],
            "client_encrypted": client_encrypted,
            "created_at": datetime.now(timezone.utc).isoformat(),
        }, db)
    else:
        meta = storage.get_metadata(file_id, db)
        # Keep the original label/category; update size to the new version.
        f = db.get(storage.File, file_id)
        f.size = len(data)
        f.client_encrypted = client_encrypted
        db.commit()
        meta = storage.get_metadata(file_id, db)
    storage.add_version(file_id, version_no, blob_name, len(data), db)
    f = db.get(storage.File, file_id)
    f.current_version = version_no
    db.commit()
    meta = storage.get_metadata(file_id, db)
    storage.audit("upload", current["username"], file_id, filename, db=db)
    await manager.broadcast(current["username"], {
        "action": "upload", "file_id": file_id, "filename": filename,
        "version": version_no,
    })
    return meta


@router.get("")
def list_files(current: dict = Depends(get_current_user),
               db: Session = Depends(get_db)):
    return storage.list_metadata(current["username"], db)


@router.get("/audit")
def list_audit(current: dict = Depends(get_current_user),
               db: Session = Depends(get_db)):
    return storage.list_audit(current["username"], db)


@router.get("/{file_id}")
def get_file(file_id: str, current: dict = Depends(get_current_user),
             db: Session = Depends(get_db)):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    return meta


@router.post("/{file_id}/download")
async def download_file(
    file_id: str, body: DownloadRequest,
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    meta, version, blob_path = _current_blob(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    if version is None or blob_path is None or not blob_path.exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
    blob = blob_path.read_bytes()
    if meta.get("client_encrypted"):
        # Browser-encrypted: return the blob untouched; the browser
        # decrypts it with the file password (WebCrypto).
        storage.audit("download", current["username"], file_id,
                      meta["filename"], db=db)
        return Response(
            content=blob,
            media_type="application/octet-stream",
            headers={
                "Content-Disposition":
                    f'attachment; filename="{meta["filename"]}"',
                "X-Client-Encrypted": "true",
            },
        )
    try:
        plaintext = decrypt_file_bytes(blob, body.password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    storage.audit("download", current["username"], file_id,
                  meta["filename"], db=db)
    return Response(
        content=plaintext,
        media_type=meta.get("content_type") or "application/octet-stream",
        headers={"Content-Disposition":
                 f'attachment; filename="{meta["filename"]}"'},
    )


@router.delete("/{file_id}")
async def delete_file(file_id: str,
                      current: dict = Depends(get_current_user),
                      db: Session = Depends(get_db)):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    for v in storage.list_versions(file_id, db):
        secure_delete(str(FILES_DIR / f"{file_id}_v{v['version']}.enc"))
    # Delete any share blobs for this file too.
    for share in db.query(ShareLink).filter(
            ShareLink.file_id == file_id).all():
        secure_delete(str(FILES_DIR / share.blob_name))
        db.delete(share)
    storage.delete_metadata(file_id, db)
    storage.audit("delete", current["username"], file_id,
                  meta["filename"], db=db)
    await manager.broadcast(current["username"], {
        "action": "delete", "file_id": file_id,
        "filename": meta["filename"],
    })
    return {"deleted": file_id, "filename": meta["filename"]}


# --- Versions (Enhancement 5) ----------------------------------------

@router.get("/{file_id}/versions")
def list_file_versions(file_id: str,
                       current: dict = Depends(get_current_user),
                       db: Session = Depends(get_db)):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    return storage.list_versions(file_id, db)


@router.post("/{file_id}/versions/{version}/download")
async def download_version(
    file_id: str, version: int, body: DownloadRequest,
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    blob_path = storage.blob_path_for(file_id, version, db)
    if blob_path is None or not Path(blob_path).exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Version not found.")
    blob = Path(blob_path).read_bytes()
    if meta.get("client_encrypted"):
        return Response(
            content=blob, media_type="application/octet-stream",
            headers={
                "Content-Disposition":
                    f'attachment; filename="{meta["filename"]}"',
                "X-Client-Encrypted": "true",
            },
        )
    try:
        plaintext = decrypt_file_bytes(blob, body.password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    storage.audit("download", current["username"], file_id,
                  f"{meta['filename']} v{version}", db=db)
    return Response(
        content=plaintext,
        media_type=meta.get("content_type") or "application/octet-stream",
        headers={"Content-Disposition":
                 f'attachment; filename="{meta["filename"]}"'},
    )


@router.post("/{file_id}/versions/{version}/restore")
async def restore_version(
    file_id: str, version: int,
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    if storage.get_version(file_id, version, db) is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Version not found.")
    f = db.get(storage.File, file_id)
    f.current_version = version
    db.commit()
    storage.audit("restore", current["username"], file_id,
                  f"{meta['filename']} v{version}", db=db)
    await manager.broadcast(current["username"], {
        "action": "restore", "file_id": file_id,
        "filename": meta["filename"], "version": version,
    })
    return storage.get_metadata(file_id, db)


# --- Shares (Enhancement 3, owner side) ------------------------------

@router.post("/{file_id}/share", status_code=status.HTTP_201_CREATED)
async def create_share(
    file_id: str, body: ShareRequest,
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    if len(body.password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Share password must be at least 8 characters.")
    meta, version, blob_path = _current_blob(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    if version is None or blob_path is None or not blob_path.exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
    try:
        plaintext = decrypt_file_bytes(blob_path.read_bytes(),
                                       body.file_password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Wrong file password.") from exc
    token = storage.new_share_token()
    blob_name = f"share_{token}.enc"
    _blob_path(blob_name).write_bytes(
        encrypt_file_bytes(plaintext, body.password))
    expires = None
    if body.expires_in_hours:
        expires = datetime.now(timezone.utc) + timedelta(
            hours=body.expires_in_hours)
    share = ShareLink(
        token=token, file_id=file_id, owner=current["username"],
        password_hash=hash_user_password(body.password),
        blob_name=blob_name, expires_at=expires,
    )
    storage.save_share(share, db)
    storage.audit("share_create", current["username"], file_id,
                  meta["filename"], db=db)
    await manager.broadcast(current["username"], {
        "action": "share", "file_id": file_id,
        "filename": meta["filename"],
    })
    return {
        "token": token,
        "url": f"/s/{token}",
        "file_id": file_id,
        "filename": meta["filename"],
        "expires_at": expires.isoformat() if expires else None,
    }


@router.get("/{file_id}/shares")
def list_file_shares(file_id: str,
                     current: dict = Depends(get_current_user),
                     db: Session = Depends(get_db)):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    return storage.list_shares(current["username"], db)


@router.delete("/{file_id}/shares/{token}")
def revoke_share(file_id: str, token: str,
                 current: dict = Depends(get_current_user),
                 db: Session = Depends(get_db)):
    share = storage.get_share(token, db)
    if (share is None or share.file_id != file_id
            or share.owner != current["username"]):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Share link not found.")
    secure_delete(str(FILES_DIR / share.blob_name))
    share.is_active = False
    db.commit()
    storage.audit("share_revoke", current["username"], file_id,
                  f"share {token}", db=db)
    return {"revoked": token}
