"""File routes — upload / list / download / delete.

Every route requires a JWT (Enhancement 1) and only ever returns or
touches files owned by the logged-in user.

Upload: multipart file + file password (form field ``password``).
The file is encrypted with AES-256-GCM before it is written to disk;
only the encrypted blob is stored. The file password is never stored.

Download: POST /api/files/{file_id}/download {password} -> the
original file bytes. A wrong password (or a tampered blob) fails
with 400 — the GCM tag does not verify.

Delete: secure deletion — the blob is overwritten with random bytes
before removal, and the action is written to the audit log.
"""
import re
from datetime import datetime, timezone

from fastapi import (
    APIRouter, Depends, File, Form, HTTPException, UploadFile, status,
)
from fastapi.responses import Response
from pydantic import BaseModel

from ..core import storage
from ..core.config import FILES_DIR, MAX_UPLOAD_BYTES
from ..core.crypto import decrypt_file_bytes, encrypt_file_bytes, secure_delete
from ..core.security import get_current_user

router = APIRouter()

_SAFE_NAME = re.compile(r"[^A-Za-z0-9._\- ]+")


class DownloadRequest(BaseModel):
    password: str


def _safe_filename(name: str) -> str:
    name = _SAFE_NAME.sub("_", name).strip(" .")
    return name or "file"


@router.post("/upload", status_code=status.HTTP_201_CREATED)
async def upload_file(
    file: UploadFile = File(...),
    password: str = Form(...),
    label: str = Form(""),
    category: str = Form(""),
    notes: str = Form(""),
    current: dict = Depends(get_current_user),
):
    if len(password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File password must be at least 8 characters.",
        )
    data = await file.read()
    if len(data) > MAX_UPLOAD_BYTES:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File is larger than the 100 MB limit.",
        )
    file_id = storage.new_file_id()
    blob = encrypt_file_bytes(data, password)
    (FILES_DIR / f"{file_id}.enc").write_bytes(blob)
    meta = storage.save_metadata({
        "file_id": file_id,
        "owner": current["username"],
        "filename": _safe_filename(file.filename or "file"),
        "size": len(data),
        "content_type": file.content_type or "application/octet-stream",
        "label": label[:100],
        "category": category[:50],
        "notes": notes[:500],
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    storage.audit("upload", current["username"], file_id, meta["filename"])
    return {k: meta.get(k) for k in storage.SAFE_META_FIELDS}


@router.get("")
def list_files(current: dict = Depends(get_current_user)):
    return storage.list_metadata(current["username"])


@router.get("/{file_id}")
def get_file(file_id: str, current: dict = Depends(get_current_user)):
    meta = storage.get_metadata(file_id)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    return {k: meta.get(k) for k in storage.SAFE_META_FIELDS}


@router.post("/{file_id}/download")
async def download_file(
    file_id: str, body: DownloadRequest,
    current: dict = Depends(get_current_user),
):
    meta = storage.get_metadata(file_id)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    blob_path = FILES_DIR / f"{file_id}.enc"
    if not blob_path.exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
    try:
        plaintext = decrypt_file_bytes(blob_path.read_bytes(), body.password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail=str(exc)) from exc
    storage.audit("download", current["username"], file_id, meta["filename"])
    return Response(
        content=plaintext,
        media_type=meta.get("content_type") or "application/octet-stream",
        headers={"Content-Disposition":
                 f'attachment; filename="{meta["filename"]}"'},
    )


@router.delete("/{file_id}")
def delete_file(file_id: str, current: dict = Depends(get_current_user)):
    meta = storage.get_metadata(file_id)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    secure_delete(str(FILES_DIR / f"{file_id}.enc"))
    storage.delete_metadata(file_id)
    storage.audit("delete", current["username"], file_id, meta["filename"])
    return {"deleted": file_id, "filename": meta["filename"]}
