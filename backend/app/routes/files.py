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

Upload rules (v2.2.0) — "FileVault" in full:
  * EVERY file type is allowed. There is no extension or MIME
    whitelist anywhere in the code — documents, images, video,
    audio, archives, code, anything. The uploaded content type is
    only stored as metadata, never checked.
  * NO limit on how many files a user can upload. No per-user file
    count cap or quota exists anywhere in the code.
  * Per-file SIZE limit stays: 1 GB per file by default
    (FILEVAULT_MAX_UPLOAD_MB, default 1024, configurable). It
    protects the server's disk and is per file, not a total cap.
  * Safety checks that are NOT type-based: empty files are
    rejected, filenames are sanitised (no path traversal), and
    blobs are stored by internal id (``{file_id}_v{n}.enc``),
    never by the raw user filename.
Download: POST /api/files/{file_id}/download {password} -> the
original file bytes. A wrong password (or a tampered blob) fails
with 400 — the GCM tag does not verify.
Delete: secure deletion — every version blob is overwritten with
random bytes before removal, and the action is written to the audit log.
"""
import csv
import io
import re
import zipfile
from datetime import datetime, timedelta, timezone

from fastapi import (
    APIRouter, Depends, File, Form, HTTPException, UploadFile, status,
)
from fastapi.responses import Response
from pydantic import BaseModel
from sqlalchemy.orm import Session

from ..core import blobstore, storage
from ..core.config import MAX_UPLOAD_BYTES, MAX_UPLOAD_MB
from ..core.crypto import decrypt_file_bytes, encrypt_file_bytes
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


def _current_blob(file_id: str, db: Session):
    """(File row, FileVersion row, blob name) for the current version."""
    meta = storage.get_metadata(file_id, db)
    if meta is None:
        return None, None, None
    version = storage.get_version(file_id, meta["current_version"], db)
    if version is None:
        return meta, None, None
    return meta, version, version.blob_name


async def _store_file(data: bytes, filename: str, password: str,
                    label: str, category: str, notes: str,
                    client_encrypted: bool, username: str,
                    db: Session,
                    content_type: str = "application/octet-stream") -> dict:
    """Validate + store ONE file. Shared by /upload and /upload-many.

    Same rules for every file, whatever the endpoint: empty files
    are rejected, files over the per-file limit (1 GB by default)
    are rejected, ANY file type is allowed, and there is no cap on
    how many files a user may upload.
    """
    if len(password) < 8:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="File password must be at least 8 characters.",
        )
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
    filename = _safe_filename(filename or "file")
    existing = storage.find_by_filename(username, filename, db)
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
    blob = data if client_encrypted else encrypt_file_bytes(data, password)
    # R2 when configured (v3.0.0), local disk otherwise — the blob
    # is already AES-256-GCM encrypted either way.
    blobstore.put_blob(blob_name, blob)
    if is_new:
        meta = storage.save_metadata({
            "file_id": file_id,
            "owner": username,
            "filename": filename,
            "size": len(data),
            "content_type": content_type or "application/octet-stream",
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
    storage.audit("upload", username, file_id, filename, db=db)
    await manager.broadcast(username, {
        "action": "upload", "file_id": file_id, "filename": filename,
        "version": version_no,
    })
    return meta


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
    data = await file.read()
    return await _store_file(data, file.filename or "file", password,
                             label, category, notes, client_encrypted,
                             current["username"], db,
                             file.content_type or
                             "application/octet-stream")


@router.post("/upload-many", status_code=status.HTTP_201_CREATED)
async def upload_many_files(
    files: list[UploadFile] = File(...),
    password: str = Form(...),
    label: str = Form(""),
    category: str = Form(""),
    notes: str = Form(""),
    client_encrypted: bool = Form(False),
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Upload several files in ONE request (v2.2.0).

    Same rules per file as /upload — any type, unlimited count,
    1 GB per-file limit, empty files rejected. One bad file never
    stops the others: every file gets its own result entry.
    Returns {"uploaded": n, "failed": m, "results": [...]} where
    each result is {filename, status: "ok"|"error", file_id?,
    detail?}. The browser-encryption flag applies to the whole
    batch; the frontend encrypts each file in the browser first
    when the box is ticked.
    """
    results = []
    for f in files:
        data = await f.read()
        try:
            meta = await _store_file(
                data, f.filename or "file", password, label, category,
                notes, client_encrypted, current["username"], db,
                f.content_type or "application/octet-stream")
            results.append({"filename": meta["filename"],
                            "file_id": meta["file_id"], "status": "ok"})
        except HTTPException as exc:
            results.append({"filename": f.filename or "file",
                            "status": "error", "detail": exc.detail})
    uploaded = sum(1 for r in results if r["status"] == "ok")
    return {"uploaded": uploaded, "failed": len(results) - uploaded,
            "results": results}


@router.get("")
def list_files(current: dict = Depends(get_current_user),
               db: Session = Depends(get_db)):
    return storage.list_metadata(current["username"], db)


@router.get("/usage")
def storage_usage(current: dict = Depends(get_current_user),
                  db: Session = Depends(get_db)):
    """Storage usage for the logged-in user (v2.6.0)."""
    return storage.usage(current["username"], db)


@router.get("/audit")
def list_audit(current: dict = Depends(get_current_user),
               db: Session = Depends(get_db)):
    return storage.list_audit(current["username"], db)


def _csv_safe(value) -> str:
    """Neutralise spreadsheet formula injection in exported cells.

    A label/notes value starting with =, +, - or @ would run as a
    formula when the CSV is opened in Excel/Sheets, so prefix it
    with an apostrophe (shown as plain text, not executed).
    """
    text = "" if value is None else str(value)
    return "'" + text if text[:1] in ("=", "+", "-", "@") else text


@router.get("/export.csv")
def export_files_csv(current: dict = Depends(get_current_user),
                     db: Session = Depends(get_db)):
    """Export the file list as CSV (v4.6.0).

    One row per file owned by the logged-in user: filename, label,
    category, size, content type, current version, version count,
    browser-encrypted flag, created date and notes. Metadata only
    — no file contents, no passwords, no share tokens — so it is
    a safe inventory/backup record to keep outside the vault.
    Cells that could be read as spreadsheet formulas are escaped.
    The export is written to the audit log as "export_csv".
    """
    files = storage.list_metadata(current["username"], db)
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["filename", "label", "category", "size_bytes",
                     "content_type", "current_version",
                     "version_count", "browser_encrypted",
                     "created_at", "notes"])
    for meta in files:
        writer.writerow([
            _csv_safe(meta.get("filename")),
            _csv_safe(meta.get("label")),
            _csv_safe(meta.get("category")),
            meta.get("size") or 0,
            _csv_safe(meta.get("content_type")),
            meta.get("current_version") or 1,
            len(storage.list_versions(meta["file_id"], db)),
            "yes" if meta.get("client_encrypted") else "no",
            meta.get("created_at") or "",
            _csv_safe(meta.get("notes")),
        ])
    storage.audit("export_csv", current["username"], "",
                  f"{len(files)} files", db=db)
    return Response(
        content=buf.getvalue(),
        media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition":
                 'attachment; filename="vault-files.csv"'},
    )


@router.get("/audit.csv")
def export_audit_csv(current: dict = Depends(get_current_user),
                     db: Session = Depends(get_db)):
    """Export the activity log as CSV (v5.0.1).

    One row per audit entry owned by the logged-in user (newest
    first, up to 1,000 entries — more than the Activity view's
    100): timestamp, action, file id and detail. Owner-scoped, so
    another user's activity never appears. Cells that could be
    read as spreadsheet formulas are escaped, same as export.csv.
    The export itself is written to the audit log as
    "export_audit_csv" (after the rows are read, so it appears in
    the next export, not this one).
    """
    rows = storage.list_audit(current["username"], db, limit=1000)
    buf = io.StringIO()
    writer = csv.writer(buf)
    writer.writerow(["timestamp", "action", "file_id", "detail"])
    for row in rows:
        writer.writerow([
            _csv_safe(row.get("timestamp")),
            _csv_safe(row.get("action")),
            _csv_safe(row.get("file_id")),
            _csv_safe(row.get("detail")),
        ])
    storage.audit("export_audit_csv", current["username"], "",
                  f"{len(rows)} entries", db=db)
    return Response(
        content=buf.getvalue(),
        media_type="text/csv; charset=utf-8",
        headers={"Content-Disposition":
                 'attachment; filename="vault-activity.csv"'},
    )


@router.get("/shares")
def list_all_shares(current: dict = Depends(get_current_user),
                    db: Session = Depends(get_db)):
    """Every share link the user owns (v5.0.0 Shared view).

    Declared before /{file_id} so "shares" is never read as a
    file id. Owner-scoped; includes each file's filename.
    """
    return storage.list_shares(current["username"], db)


@router.get("/insights")
def vault_insights(current: dict = Depends(get_current_user),
                   db: Session = Depends(get_db)):
    """Vault insights for the logged-in user (v5.0.3).

    Largest file, files missing a category/label/notes, pinned
    and browser-encrypted counts, old-version storage and active
    share links — metadata only, owner-scoped. Declared before
    /{file_id} so "insights" is never read as a file id.
    """
    return storage.insights(current["username"], db)


@router.get("/{file_id}")
def get_file(file_id: str, current: dict = Depends(get_current_user),
             db: Session = Depends(get_db)):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    return meta


class UpdateDetailsRequest(BaseModel):
    filename: str | None = None
    label: str | None = None
    category: str | None = None
    notes: str | None = None


@router.patch("/{file_id}")
async def update_file_details(
    file_id: str, body: UpdateDetailsRequest,
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    """Edit a file's name, label, category and notes (v4.3.0/v4.7.0).

    Only the fields actually sent are changed — the rest keep
    their values. Renaming (v4.7.0) changes only the stored
    filename: the encrypted blobs, versions and file password are
    untouched, so the file still opens exactly as before. The new
    name goes through the same sanitiser as an upload; an empty
    name is rejected (400) and a name another of your files
    already uses is rejected (409), because same-name uploads are
    treated as new versions and two files sharing a name would
    make that ambiguous. Same length caps as upload (label 100,
    category 50, notes 500); longer text is trimmed, not rejected.
    Owner only: another user's file looks like it does not exist.
    """
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    f = db.get(storage.File, file_id)
    renamed = False
    if body.filename is not None:
        new_name = _safe_filename(body.filename.strip())
        if not body.filename.strip() or new_name == "file" and body.filename.strip(" .") == "":
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Filename cannot be empty.")
        if new_name != f.filename:
            clash = storage.find_by_filename(
                current["username"], new_name, db)
            if clash is not None and clash.file_id != file_id:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="Another file already uses that name.")
            f.filename = new_name[:255]
            renamed = True
    if body.label is not None:
        f.label = body.label[:100]
    if body.category is not None:
        f.category = body.category[:50]
    if body.notes is not None:
        f.notes = body.notes[:500]
    db.commit()
    storage.audit("rename" if renamed else "details_update",
                  current["username"], file_id, f.filename, db=db)
    await manager.broadcast(current["username"], {
        "action": "rename" if renamed else "details_update",
        "file_id": file_id, "filename": f.filename,
    })
    return storage.get_metadata(file_id, db)


class PinRequest(BaseModel):
    pinned: bool


@router.post("/{file_id}/pin")
async def pin_file(file_id: str, body: PinRequest,
                   current: dict = Depends(get_current_user),
                   db: Session = Depends(get_db)):
    """Pin or unpin a file (v4.8.0).

    Pinned files stay at the top of All files whatever sort is
    chosen, so favourites are always one glance away. Pinning is
    metadata only — blobs, versions and the file password are
    untouched — and it is idempotent (pinning a pinned file is a
    no-op success). Owner only: another user's file is 404.
    """
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    storage.set_pinned(file_id, current["username"], body.pinned, db)
    storage.audit("pin" if body.pinned else "unpin",
                  current["username"], file_id, meta["filename"],
                  db=db)
    await manager.broadcast(current["username"], {
        "action": "pin" if body.pinned else "unpin",
        "file_id": file_id, "filename": meta["filename"],
    })
    return storage.get_metadata(file_id, db)


class PinManyRequest(BaseModel):
    file_ids: list[str]
    pinned: bool


@router.post("/pin-many")
async def pin_many_files(body: PinManyRequest,
                         current: dict = Depends(get_current_user),
                         db: Session = Depends(get_db)):
    """Pin or unpin several files at once (v4.9.0).

    The bulk companion to pinning one file: tick files in All
    files, then Pin selected / Unpin selected. Duplicate ids are
    counted once. Every id is checked before anything changes,
    so if one id is not this user's file the whole request is
    404 and no file is pinned or unpinned (no partial update).
    Idempotent like the single-file pin, audit-logged once as
    "pin_many" / "unpin_many" with the file count, and pushed to
    other open tabs over live sync.
    """
    file_ids = list(dict.fromkeys(body.file_ids))
    if not file_ids:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Select at least one file.")
    for file_id in file_ids:
        meta = storage.get_metadata(file_id, db)
        if meta is None or meta.get("owner") != current["username"]:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                detail="File not found.")
    for file_id in file_ids:
        storage.set_pinned(file_id, current["username"],
                           body.pinned, db)
    storage.audit("pin_many" if body.pinned else "unpin_many",
                  current["username"], "",
                  f"{len(file_ids)} files", db=db)
    await manager.broadcast(current["username"], {
        "action": "pin_many" if body.pinned else "unpin_many",
        "file_ids": file_ids,
    })
    return {"pinned": body.pinned, "updated": len(file_ids),
            "file_ids": file_ids}


class CategoryManyRequest(BaseModel):
    file_ids: list[str]
    category: str


@router.post("/category-many")
async def set_category_many(body: CategoryManyRequest,
                            current: dict = Depends(get_current_user),
                            db: Session = Depends(get_db)):
    """Set one category on several files at once (v4.10.0).

    Tick files in All files, then Set category — every ticked
    file gets the same category in one request, so a batch can
    be organised without editing each file. An empty category
    clears it. Same 50-char cap as upload/edit (longer text is
    trimmed). Duplicate ids counted once; every id is checked
    before anything changes, so another user's file is 404
    with no partial update. Metadata only — blobs, versions
    and file passwords are untouched. Audit-logged once as
    "category_many", pushed over live sync.
    """
    file_ids = list(dict.fromkeys(body.file_ids))
    if not file_ids:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Select at least one file.")
    for file_id in file_ids:
        meta = storage.get_metadata(file_id, db)
        if meta is None or meta.get("owner") != current["username"]:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                detail="File not found.")
    category = body.category.strip()[:50]
    for file_id in file_ids:
        db.get(storage.File, file_id).category = category
    db.commit()
    storage.audit("category_many", current["username"], "",
                  f"{len(file_ids)} files -> {category or '(none)'}",
                  db=db)
    await manager.broadcast(current["username"], {
        "action": "category_many", "file_ids": file_ids,
        "category": category,
    })
    return {"category": category, "updated": len(file_ids),
            "file_ids": file_ids}


class LabelManyRequest(BaseModel):
    file_ids: list[str]
    label: str


@router.post("/label-many")
async def set_label_many(body: LabelManyRequest,
                         current: dict = Depends(get_current_user),
                         db: Session = Depends(get_db)):
    """Set one label on several files at once (v5.0.2).

    Tick files in Files, then Set label — every ticked file
    gets the same label in one request, so a batch can be
    tagged without editing each file. An empty label clears
    it. Same 100-char cap as upload/edit (longer text is
    trimmed). Duplicate ids counted once; every id is checked
    before anything changes, so another user's file is 404
    with no partial update. Metadata only — blobs, versions
    and file passwords are untouched. Audit-logged once as
    "label_many", pushed over live sync.
    """
    file_ids = list(dict.fromkeys(body.file_ids))
    if not file_ids:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Select at least one file.")
    for file_id in file_ids:
        meta = storage.get_metadata(file_id, db)
        if meta is None or meta.get("owner") != current["username"]:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                detail="File not found.")
    label = body.label.strip()[:100]
    for file_id in file_ids:
        db.get(storage.File, file_id).label = label
    db.commit()
    storage.audit("label_many", current["username"], "",
                  f"{len(file_ids)} files -> {label or '(none)'}",
                  db=db)
    await manager.broadcast(current["username"], {
        "action": "label_many", "file_ids": file_ids,
        "label": label,
    })
    return {"label": label, "updated": len(file_ids),
            "file_ids": file_ids}


class DuplicateManyRequest(BaseModel):
    file_ids: list[str]


@router.post("/duplicate-many", status_code=status.HTTP_201_CREATED)
async def duplicate_many_files(body: DuplicateManyRequest,
                               current: dict = Depends(get_current_user),
                               db: Session = Depends(get_db)):
    """Make copies of several files at once (v4.11.0).

    The bulk companion to "Make a copy": tick files in All
    files, then Make copies — every ticked file is copied in
    one request. Each copy keeps every version's encrypted
    blob as-is (so it opens with the same file password as
    its original, and browser-encrypted files stay
    browser-encrypted), its label/category/notes, and is
    named "name (copy).ext" ("(copy 2)"... if taken).
    Share links are NOT copied. Duplicate ids are counted
    once. Every id — and every version blob — is checked
    before anything is copied, so another user's file (or a
    missing blob) is 404 with no partial copies. Empty
    selection is 400. Audit-logged once as "duplicate_many"
    with the file count, pushed over live sync. Returns
    {"copied": n, "copies": [new file metadata, ...]}.
    """
    file_ids = list(dict.fromkeys(body.file_ids))
    if not file_ids:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Select at least one file.")
    metas = []
    for file_id in file_ids:
        meta = storage.get_metadata(file_id, db)
        if meta is None or meta.get("owner") != current["username"]:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                detail="File not found.")
        versions = storage.list_versions(file_id, db)
        if not versions or any(
                not blobstore.blob_exists(
                    f"{file_id}_v{v['version']}.enc")
                for v in versions):
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                detail="Encrypted file is missing.")
        metas.append(meta)
    copies = [_copy_file(meta, current["username"], db)
              for meta in metas]
    storage.audit("duplicate_many", current["username"], "",
                  f"{len(copies)} files", db=db)
    await manager.broadcast(current["username"], {
        "action": "duplicate_many",
        "file_ids": [c["file_id"] for c in copies],
    })
    return {"copied": len(copies), "copies": copies}


@router.post("/{file_id}/download")
async def download_file(
    file_id: str, body: DownloadRequest,
    current: dict = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    meta, version, blob_name = _current_blob(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    if version is None or blob_name is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
    blob = blobstore.get_blob(blob_name)
    if blob is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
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


class DownloadZipRequest(BaseModel):
    file_ids: list[str]
    password: str


@router.post("/download-zip")
async def download_zip(body: DownloadZipRequest,
                       current: dict = Depends(get_current_user),
                       db: Session = Depends(get_db)):
    """Download several of the user's files as one ZIP (v4.4.0).

    One password is applied to every selected file — the normal
    case, since upload-many stores a whole batch under one
    password. Each file is decrypted server-side (AES-256-GCM)
    and written into the ZIP under its original filename; names
    are de-duplicated inside the ZIP if two files ever share one.
    A file whose password does not match, or whose blob is
    browser-encrypted (the server cannot decrypt it), is skipped
    and named in the X-Zip-Skipped response header instead of
    failing the whole download — unless nothing at all could be
    decrypted, which is a 400. Owner only: an id that is not
    this user's file makes the whole request 404, like every
    other file endpoint. Each included file is written to the
    audit log as "download_zip".
    """
    if not body.file_ids:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Select at least one file.")
    skipped: list[str] = []
    used_names: set[str] = set()
    buf = io.BytesIO()
    added = 0
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        for file_id in body.file_ids:
            meta, version, blob_name = _current_blob(file_id, db)
            if meta is None or meta.get("owner") != current["username"]:
                raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                                    detail="File not found.")
            if version is None or blob_name is None:
                skipped.append(meta["filename"])
                continue
            blob = blobstore.get_blob(blob_name)
            if blob is None:
                skipped.append(meta["filename"])
                continue
            if meta.get("client_encrypted"):
                skipped.append(meta["filename"]
                               + " (browser-encrypted)")
                continue
            try:
                plaintext = decrypt_file_bytes(blob, body.password)
            except ValueError:
                skipped.append(meta["filename"])
                continue
            name = meta["filename"]
            base, dot, ext = name.rpartition(".")
            n = 2
            while name in used_names:
                name = (f"{base} ({n}){dot}{ext}" if dot
                        else f"{base} ({n})")
                n += 1
            used_names.add(name)
            zf.writestr(name, plaintext)
            storage.audit("download_zip", current["username"], file_id,
                          meta["filename"], db=db)
            added += 1
    if added == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No files could be decrypted with that password.")
    headers = {
        "Content-Disposition": 'attachment; filename="vault-files.zip"',
    }
    if skipped:
        headers["X-Zip-Skipped"] = ", ".join(skipped)
    return Response(content=buf.getvalue(), media_type="application/zip",
                    headers=headers)


def _copy_file(meta: dict, username: str, db: Session) -> dict:
    """Copy one file (every version) under a new id (v4.5.0).

    Shared by POST /{id}/duplicate and POST /duplicate-many
    (v4.11.0). The encrypted blobs are copied as-is, so the
    copy opens with the SAME file password as the original
    (browser-encrypted files stay browser-encrypted) and no
    password is needed to make the copy. Named
    "name (copy).ext" — "(copy 2)", "(copy 3)"... if taken —
    keeping label, category, notes, content type and current
    version. Share links are NOT copied. Caller checks
    ownership; a missing blob is 404. No audit/broadcast
    here — each endpoint logs its own action.
    """
    file_id = meta["file_id"]
    versions = storage.list_versions(file_id, db)
    blobs = []
    for v in versions:
        blob = blobstore.get_blob(f"{file_id}_v{v['version']}.enc")
        if blob is None:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Encrypted file is missing.")
        blobs.append((v, blob))
    if not blobs:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
    base, dot, ext = meta["filename"].rpartition(".")
    if not dot:
        base, ext = meta["filename"], ""
    def _copy_name(n):
        suffix = " (copy)" if n == 1 else f" (copy {n})"
        return f"{base}{suffix}.{ext}" if ext else f"{base}{suffix}"
    n = 1
    while storage.find_by_filename(username,
                                   _copy_name(n), db) is not None:
        n += 1
    new_id = storage.new_file_id()
    for v, blob in blobs:
        blobstore.put_blob(f"{new_id}_v{v['version']}.enc", blob)
    storage.save_metadata({
        "file_id": new_id,
        "owner": username,
        "filename": _copy_name(n),
        "size": meta["size"],
        "content_type": meta.get("content_type")
        or "application/octet-stream",
        "label": meta.get("label") or "",
        "category": meta.get("category") or "",
        "notes": meta.get("notes") or "",
        "client_encrypted": bool(meta.get("client_encrypted")),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }, db)
    for v, _blob in blobs:
        storage.add_version(new_id, v["version"],
                            f"{new_id}_v{v['version']}.enc",
                            v["size"], db)
    f = db.get(storage.File, new_id)
    f.current_version = meta["current_version"]
    db.commit()
    return storage.get_metadata(new_id, db)


@router.post("/{file_id}/duplicate", status_code=status.HTTP_201_CREATED)
async def duplicate_file(file_id: str,
                         current: dict = Depends(get_current_user),
                         db: Session = Depends(get_db)):
    """Make a copy of a file (v4.5.0). See _copy_file.

    Owner only: another user's file looks like it does not exist.
    """
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    copy = _copy_file(meta, current["username"], db)
    storage.audit("duplicate", current["username"],
                  copy["file_id"], copy["filename"], db=db)
    await manager.broadcast(current["username"], {
        "action": "duplicate", "file_id": copy["file_id"],
        "filename": copy["filename"],
    })
    return copy


@router.delete("/{file_id}")
async def delete_file(file_id: str,
                      current: dict = Depends(get_current_user),
                      db: Session = Depends(get_db)):
    meta = storage.get_metadata(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    for v in storage.list_versions(file_id, db):
        blobstore.delete_blob(f"{file_id}_v{v['version']}.enc")
    # Delete any share blobs for this file too.
    for share in db.query(ShareLink).filter(
            ShareLink.file_id == file_id).all():
        blobstore.delete_blob(share.blob_name)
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
    version_row = storage.get_version(file_id, version, db)
    if version_row is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Version not found.")
    blob = blobstore.get_blob(version_row.blob_name)
    if blob is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Version not found.")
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
    meta, version, blob_name = _current_blob(file_id, db)
    if meta is None or meta.get("owner") != current["username"]:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="File not found.")
    if version is None or blob_name is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
    blob = blobstore.get_blob(blob_name)
    if blob is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Encrypted file is missing.")
    try:
        plaintext = decrypt_file_bytes(blob, body.file_password)
    except ValueError as exc:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST,
                            detail="Wrong file password.") from exc
    token = storage.new_share_token()
    blob_name = f"share_{token}.enc"
    blobstore.put_blob(blob_name,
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
    return storage.list_shares(current["username"], db,
                               file_id=file_id)


@router.delete("/{file_id}/shares/{token}")
def revoke_share(file_id: str, token: str,
                 current: dict = Depends(get_current_user),
                 db: Session = Depends(get_db)):
    share = storage.get_share(token, db)
    if (share is None or share.file_id != file_id
            or share.owner != current["username"]):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND,
                            detail="Share link not found.")
    blobstore.delete_blob(share.blob_name)
    share.is_active = False
    db.commit()
    storage.audit("share_revoke", current["username"], file_id,
                  f"share {token}", db=db)
    return {"revoked": token}
