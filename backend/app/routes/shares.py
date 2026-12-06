"""Public share routes — Enhancement 3 (recipient side, no account needed).

GET  /s/{token}           -> share info (filename, owner, expiry)
POST /s/{token}/download  -> {password} -> the original file bytes

A share link is protected by its own password. The share blob was
re-encrypted with that password when the link was created, so the
recipient only ever needs the share password — never the owner's
file password, and never an account.

Wrong password -> 400. Expired or revoked link -> 404.
"""
from datetime import datetime, timezone
from pathlib import Path

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core import storage
from ..core.config import FILES_DIR
from ..core.crypto import decrypt_file_bytes
from ..core.database import get_db
from ..core.ratelimit import rate_limit_share
from ..core.security import verify_user_password

router = APIRouter()


class ShareDownloadRequest(BaseModel):
    password: str


def _live_share(token: str, db: Session):
    share = storage.get_share(token, db)
    if share is None or not share.is_active:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Share link not found.")
    if share.expires_at is not None:
        expires = share.expires_at
        if expires.tzinfo is None:
            expires = expires.replace(tzinfo=timezone.utc)
        if expires < datetime.now(timezone.utc):
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                detail="Share link has expired.")
    return share


@router.get("/s/{token}")
def share_info(token: str, db: Session = Depends(get_db)):
    share = _live_share(token, db)
    meta = storage.get_metadata(share.file_id, db)
    return {
        "token": share.token,
        "filename": meta["filename"] if meta else "file",
        "owner": share.owner,
        "expires_at": share.expires_at.isoformat()
        if share.expires_at else None,
        "download_count": share.download_count,
    }


@router.post("/s/{token}/download",
             dependencies=[Depends(rate_limit_share)])
def share_download(token: str, body: ShareDownloadRequest,
                   db: Session = Depends(get_db)):
    share = _live_share(token, db)
    if not verify_user_password(body.password, share.password_hash):
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Wrong share password.")
    blob_path = FILES_DIR / share.blob_name
    if not blob_path.exists():
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Shared file is missing.")
    try:
        plaintext = decrypt_file_bytes(blob_path.read_bytes(), body.password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Wrong share password.") from exc
    share.download_count += 1
    db.commit()
    storage.audit("share_download", share.owner, share.file_id,
                  f"share {token}", db=db)
    meta = storage.get_metadata(share.file_id, db)
    filename = meta["filename"] if meta else "file"
    content_type = meta["content_type"] if meta else "application/octet-stream"
    return Response(
        content=plaintext, media_type=content_type,
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )
