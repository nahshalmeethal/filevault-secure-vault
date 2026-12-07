"""File-blob storage (v3.0.0) — local disk by default, Cloudflare R2
when configured.

Blobs are already AES-256-GCM encrypted by the app before they get
here (see core/crypto.py), so what R2 stores is ciphertext, never
plain files. The blob name is an internal id (``{file_id}_v{n}.enc``),
never the user's filename.

Backends:
  * local — ``<storage>/files/<blob_name>`` (the behaviour since
    v1.1.0). Used whenever the R2 variables are not all set.
  * r2    — Cloudflare R2 over its S3-compatible API, using only the
    Python standard library (urllib + HMAC SigV4 signing, no boto3
    dependency). Used when all four of FILEVAULT_R2_ENDPOINT,
    FILEVAULT_R2_BUCKET, FILEVAULT_R2_ACCESS_KEY_ID and
    FILEVAULT_R2_SECRET_ACCESS_KEY are set.

Migration is one-way and safe: existing local blobs stay readable.
``get_blob`` tries R2 first and falls back to local disk when the
object is not in R2, so files uploaded before R2 was switched on
keep downloading. New uploads go to R2 only.

Public helpers (used by routes/files.py and routes/shares.py):
  put_blob(name, data)   -> store a blob (R2 when enabled, else disk)
  get_blob(name)         -> bytes, or None when the blob is nowhere
  blob_exists(name)      -> True when the blob is in R2 or on disk
  delete_blob(name)      -> remove it (secure-overwrite on disk;
                            plain object delete on R2 — R2 has no
                            local disk to overwrite)
  backend_name()         -> "r2" or "local"
"""
import hashlib
import hmac
import os
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone

from .config import (
    FILES_DIR, R2_ACCESS_KEY_ID, R2_BUCKET, R2_ENABLED, R2_ENDPOINT,
    R2_SECRET_ACCESS_KEY,
)
from .crypto import secure_delete

# ------------------------------------------------------------------
# Minimal S3 client (SigV4) — standard library only.
# ------------------------------------------------------------------

def _hmac(key: bytes, msg: str) -> bytes:
    return hmac.new(key, msg.encode("utf-8"), hashlib.sha256).digest()


def _sign(key: bytes, msg: str) -> bytes:
    return _hmac(key, msg)


def _s3_request(method: str, key: str, data: bytes | None = None,
                content_type: str = "application/octet-stream"):
    """One signed S3 request against the R2 endpoint.

    Returns (status, body bytes). Raises urllib.error.HTTPError for
    HTTP errors (404 etc.) and URLError when the endpoint cannot be
    reached at all.
    """
    endpoint = R2_ENDPOINT.rstrip("/")
    url = f"{endpoint}/{R2_BUCKET}/{urllib.parse.quote(key, safe='')}"
    now = datetime.now(timezone.utc)
    amz_date = now.strftime("%Y%m%dT%H%M%SZ")
    date_stamp = now.strftime("%Y%m%d")
    region = "auto"  # R2 uses "auto" as the SigV4 region
    service = "s3"
    payload_hash = hashlib.sha256(data or b"").hexdigest()
    host = urllib.parse.urlparse(endpoint).netloc
    headers = {
        "host": host,
        "x-amz-content-sha256": payload_hash,
        "x-amz-date": amz_date,
    }
    if data is not None:
        headers["content-type"] = content_type
        headers["content-length"] = str(len(data))
    signed_headers = ";".join(sorted(headers))
    canonical_headers = "".join(
        f"{k}:{headers[k].strip()}\n" for k in sorted(headers))
    parsed = urllib.parse.urlparse(url)
    canonical_request = "\n".join([
        method, parsed.path, parsed.query,
        canonical_headers, signed_headers, payload_hash,
    ])
    scope = f"{date_stamp}/{region}/{service}/aws4_request"
    string_to_sign = "\n".join([
        "AWS4-HMAC-SHA256", amz_date, scope,
        hashlib.sha256(canonical_request.encode("utf-8")).hexdigest(),
    ])
    k_date = _sign(("AWS4" + R2_SECRET_ACCESS_KEY).encode("utf-8"),
                   date_stamp)
    k_region = _sign(k_date, region)
    k_service = _sign(k_region, service)
    k_signing = _sign(k_service, "aws4_request")
    signature = _hmac(k_signing, string_to_sign).hex()
    headers["Authorization"] = (
        f"AWS4-HMAC-SHA256 Credential={R2_ACCESS_KEY_ID}/{scope}, "
        f"SignedHeaders={signed_headers}, Signature={signature}")
    req = urllib.request.Request(url, data=data, method=method,
                                 headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return resp.status, resp.read()
    except urllib.error.HTTPError as exc:
        # Return the status/body to the caller instead of raising,
        # so a 404 is a normal "not found", not a crash.
        return exc.code, exc.read()


# ------------------------------------------------------------------
# Local-disk backend (the original behaviour).
# ------------------------------------------------------------------

def _local_path(name: str):
    return FILES_DIR / name


def _local_put(name: str, data: bytes) -> None:
    _local_path(name).write_bytes(data)


def _local_get(name: str) -> bytes | None:
    path = _local_path(name)
    return path.read_bytes() if path.exists() else None


def _local_exists(name: str) -> bool:
    return _local_path(name).exists()


def _local_delete(name: str) -> None:
    secure_delete(str(_local_path(name)))


# ------------------------------------------------------------------
# Public helpers — pick the backend from the environment.
# ------------------------------------------------------------------

def backend_name() -> str:
    """Which backend new uploads go to: "r2" or "local"."""
    return "r2" if R2_ENABLED else "local"


def put_blob(name: str, data: bytes) -> None:
    """Store a blob. Raises on failure (the caller turns it into a
    500) — a failed R2 upload must never silently become a file
    the vault thinks it stored."""
    if R2_ENABLED:
        status, _ = _s3_request("PUT", name, data)
        if status not in (200, 201, 204):
            raise OSError(
                f"R2 upload failed for {name}: HTTP {status}")
        return
    _local_put(name, data)


def get_blob(name: str) -> bytes | None:
    """Read a blob. R2 first when enabled; local disk as a fallback
    so blobs uploaded before R2 was switched on stay readable."""
    if R2_ENABLED:
        try:
            status, body = _s3_request("GET", name)
        except urllib.error.URLError:
            # R2 unreachable — fall back to the local copy if there
            # is one, so old files still download.
            return _local_get(name)
        if status == 200:
            return body
        # Not in R2 (404 or anything else) — try the local copy.
        return _local_get(name)
    return _local_get(name)


def blob_exists(name: str) -> bool:
    if R2_ENABLED:
        try:
            status, _ = _s3_request("HEAD", name)
        except urllib.error.URLError:
            return _local_exists(name)
        if status == 200:
            return True
        return _local_exists(name)
    return _local_exists(name)


def delete_blob(name: str) -> None:
    """Delete a blob from wherever it lives. Local copies are
    securely overwritten first (see core/crypto.secure_delete);
    R2 objects are deleted through the API."""
    if R2_ENABLED:
        try:
            _s3_request("DELETE", name)
        except urllib.error.URLError:
            pass  # R2 unreachable — the local copy is still removed
    _local_delete(name)


def r2_configured() -> bool:
    """True when all four R2 variables are set (used by /api/health
    reporting and the tests)."""
    return R2_ENABLED
