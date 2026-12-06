"""Migrate v1.1.0 JSON data into the v2.0.0 SQLite database.

Reads, if they exist:
  * backend/storage/users.json            -> users table
  * backend/storage/metadata/*.json       -> files + file_versions tables
    (each file becomes version 1; its blob <file_id>.enc is renamed
     to <file_id>_v1.enc so versioned paths line up)
  * backend/storage/audit/audit.jsonl     -> audit_log table

Safe to run more than once: rows that already exist are skipped,
and a blob that was already renamed is not renamed again.

Run from the backend directory:
    python3 scripts/migrate_json_to_db.py
"""
import json
import os
import shutil
import sys
from datetime import datetime
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from app.core.config import AUDIT_DIR, FILES_DIR, METADATA_DIR, USERS_FILE
from app.core.database import (
    AuditLog, File, FileVersion, User, db_session, init_db,
)


def _parse_dt(value):
    if not value:
        return None
    try:
        return datetime.fromisoformat(value)
    except (ValueError, TypeError):
        return None


def main():
    init_db()
    db = db_session()
    users = files = versions = audits = 0
    try:
        if USERS_FILE.exists():
            data = json.loads(USERS_FILE.read_text(encoding="utf-8"))
            for username, rec in data.items():
                if db.get(User, username) is not None:
                    continue
                db.add(User(
                    username=username,
                    password_hash=rec.get("password_hash", ""),
                    created_at=_parse_dt(rec.get("created_at"))
                    or datetime.now(),
                ))
                users += 1
            db.commit()
        for path in sorted(METADATA_DIR.glob("*.json")):
            try:
                meta = json.loads(path.read_text(encoding="utf-8"))
            except (json.JSONDecodeError, OSError):
                continue
            file_id = meta.get("file_id")
            if not file_id or db.get(File, file_id) is not None:
                continue
            db.add(File(
                file_id=file_id,
                owner=meta.get("owner", ""),
                filename=meta.get("filename", "file"),
                size=meta.get("size", 0),
                content_type=meta.get("content_type")
                or "application/octet-stream",
                label=meta.get("label", ""),
                category=meta.get("category", ""),
                notes=meta.get("notes", ""),
                client_encrypted=False,
                current_version=1,
                created_at=_parse_dt(meta.get("created_at"))
                or datetime.now(),
            ))
            files += 1
            # Rename the v1.1.0 blob to the versioned name.
            old_blob = FILES_DIR / f"{file_id}.enc"
            new_blob = FILES_DIR / f"{file_id}_v1.enc"
            if old_blob.exists() and not new_blob.exists():
                shutil.move(str(old_blob), str(new_blob))
            db.add(FileVersion(
                file_id=file_id, version=1,
                blob_name=f"{file_id}_v1.enc",
                size=meta.get("size", 0),
                created_at=_parse_dt(meta.get("created_at"))
                or datetime.now(),
            ))
            versions += 1
            db.commit()
        audit_path = AUDIT_DIR / "audit.jsonl"
        if audit_path.exists():
            for line in audit_path.read_text(encoding="utf-8").splitlines():
                try:
                    rec = json.loads(line)
                except json.JSONDecodeError:
                    continue
                db.add(AuditLog(
                    timestamp=_parse_dt(rec.get("timestamp"))
                    or datetime.now(),
                    action=rec.get("action", ""),
                    user=rec.get("user", ""),
                    file_id=rec.get("file_id"),
                    detail=rec.get("detail", ""),
                ))
                audits += 1
            db.commit()
    finally:
        db.close()
    print(f"Migrated: {users} users, {files} files, "
          f"{versions} versions, {audits} audit records.")
    print("Done. The old JSON files are left untouched — delete them "
          "yourself once you have checked the database.")


if __name__ == "__main__":
    main()
