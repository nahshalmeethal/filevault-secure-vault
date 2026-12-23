"""VAULT v5.0.3 end-to-end tests — runs the real API over HTTP.

Starts uvicorn on 127.0.0.1:8001 with a throwaway storage dir, then
checks, in order:
  0. migration: v1.1.0 JSON data (users.json + metadata + audit.jsonl)
     is imported into SQLite by scripts/migrate_json_to_db.py
  1. health (v2.1.0), auth, JWT, unauthenticated access rejected
  2. upload / list / download round-trip, wrong password rejected,
     per-user isolation, secure delete, audit log via the API
  3. 2FA (Enhancement 4): setup, enable, login requires 2FA, code
     login, wrong code rejected, backup code login (one-time use)
  4. versioning (Enhancement 5): same-name upload -> v2, list
     versions, download v1, restore v1
  5. sharing (Enhancement 3): create link, public info, wrong
     share password rejected, download works, expired link rejected,
     revoked link rejected
  6. client-side encryption: browser-encrypted upload is stored
     as-is and returned untouched for the browser to decrypt
  7. real-time sync (Enhancement 6): WebSocket gets a file_changed
     event on upload
  8. Website: React frontend served (built bundle + shell)
  9. Hardening (v2.1.0): security headers, rate limits on auth and
     share downloads, upload size/empty checks, client-side
     encryption on by default in the frontend, production JWT
     secret validation, Postgres engine path
  10. v2.2.0 — optional 2FA (challenge token, status endpoint,
      disable with a code), username & password rules,
      appearance customization, any file type / unlimited count /
      1 GB per file, multi-file upload (upload-many), in-app
      firewall (auto-block + manual block, separate servers)
  11. v2.3.0 — minimal multi-page frontend (login / register /
      2FA / dashboard views, menu, numbered panels), username
      change (v2.5.0: freed names can be taken again), profile photo
      upload + fetch (2 MB image limit)
  12. v2.3.1 — backend/sql/schema.sql matches the SQLAlchemy
      tables, and scripts/start.sh + scripts/test.sh exist,
      are executable and pass a syntax check
  13. v2.5.0 — human check removed completely (no endpoint, no
      box, no honeypot): register + login work with username +
      password only, even after failed logins; accounts are
      stored in the database (checked in the SQLite file)
  14. v2.6.0 — storage usage: GET /api/files/usage reports file
      count, current-version bytes and all-version bytes, and
      rejects unauthenticated requests
  15. v3.0.0 — React frontend: built bundle exists in the repo
      and is served, shell + bundle carry the VAULT armor look
      and every view/panel, client-side encryption stays on by
      default
  16. v3.0.0 — biometric unlock (WebAuthn): register a passkey
      with a real P-256 credential (attestation + assertion are
      built and signed in the test, not mocked server-side),
      log in with it, wrong signatures / replayed challenges /
      unknown credentials rejected, passkey login still asks
      for 2FA when 2FA is on, removing a passkey locks it out
      while password login keeps working
  17. v3.0.0 — R2 storage: with the R2 variables unset blobs stay
      on local disk; with them set (against a fake S3 server in
      the test) new uploads go to R2, downloads come from R2,
      and blobs left on local disk before R2 was switched on
      stay readable (migration fallback)
  18. v4.0.0 — 3D cinematic redesign: Three.js scene (rotating
      gold vault door + gold dust, mouse parallax) behind the
      app, glass panels, gold shimmer title, graceful fallback
      to the CSS gradient when WebGL is unavailable
  19. v4.1.0 — 3D scene reframed from real screenshots (soft
      round bokeh dust, door framed away from content, lower
      exposure) + Telegram/Instagram design language: gradient
      accents, story-ring thumbnails, Telegram toggle switch and
      pill buttons, feed-like file cards
  20. v4.2.0 — bulk delete in All files: tick rows (or Select all
      shown), one confirm deletes every ticked file, failures are
      reported and the survivors stay listed
  21. v4.3.0 — edit file details: PATCH /api/files/{id} changes
      label/category/notes after upload, only the fields sent are
      changed, other users get 404; Edit details panel in All files
  22. v4.4.0 — download selected as one ZIP: POST
      /api/files/download-zip decrypts each ticked file with one
      shared password and returns a ZIP; files that will not
      decrypt are skipped and named in X-Zip-Skipped, other
      users get 404; button in All files
  23. v4.5.0 — make a copy: POST /api/files/{id}/duplicate copies
      every version's encrypted blob under a new id named
      "name (copy).ext"; the copy downloads with the same file
      password, a second copy is "(copy 2)", other users get 404;
      Make a copy button in All files
  24. v4.6.0 — export file list as CSV: GET /api/files/export.csv
      returns one metadata row per file (no contents/passwords),
      formula-like cells are escaped, other users see only their
      own (empty) list, unauthenticated is rejected; Export list
      button in All files
  25. v4.7.0 — rename a file: PATCH filename changes only the
      stored name (download still works with the same password),
      a name another of your files uses is 409, an empty name is
      400, other users get 404; Filename field in Edit details
  26. v4.8.0 — pin a file: POST /api/files/{id}/pin pins/unpins
      (idempotent, pinned flag in list + detail, other users
      404, unauthenticated 401); Pin/Unpin button, pinned first
  27. v4.9.0 — pin/unpin selected: POST /api/files/pin-many pins
      or unpins every ticked file in one request (duplicates
      counted once, empty selection 400, another user's file
      404 with no partial update, unauthenticated 401);
      Pin selected / Unpin selected buttons in All files
  28. v4.10.0 — set category for selected: POST
      /api/files/category-many puts every ticked file in one
      category (empty clears, duplicates counted once, empty
      selection 400, another user's file 404 with no partial
      update, unauthenticated 401); Set category button
  29. v4.11.0 — make copies of selected: POST
      /api/files/duplicate-many copies every ticked file
      (all versions, same file passwords, "(copy)" names;
      duplicates counted once, empty selection 400, another
      user's file 404 with no partial copies, unauthenticated
      401); Make copies button in All files
  30. v5.0.0 — major redesign: landing page presenting the
      whole product, app shell (Home/Files/Upload/Shared/
      Activity/Settings/About), unified selection toolbar,
      file detail drawer, toasts + in-app dialogs (no browser
      prompt/confirm), GET /api/files/shares for the Shared
      view and a truly per-file share list
  31. v5.0.1 — export activity log as CSV: GET
      /api/files/audit.csv (owner-scoped, newest first, up to
      1,000 entries, formula-safe cells, unauthenticated 401);
      Export activity (.csv) button in the Activity view
  32. v5.0.2 — set label for selected: POST
      /api/files/label-many puts one label on every ticked file
      (empty clears, duplicates counted once, empty selection
      400, another user's file 404 with no partial update,
      unauthenticated 401); Set label button in the toolbar
  33. v5.0.3 — vault insights: GET /api/files/insights
      (largest file, uncategorised/unlabelled counts, old-version
      bytes, active shares; owner-scoped, unauthenticated 401);
      Vault insights section on Home

Run:  python3 tests/run_tests.py
Exit code 0 = all checks passed.
"""
import asyncio
import csv
import io
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
import zipfile

BASE = "http://127.0.0.1:8001"
ORIGINAL = b"FileVault Day 1 test file.\nSecret line: the eagle flies at midnight.\n"
V2_CONTENT = b"FileVault version 2 content.\nSecond version of the note.\n"
RESULTS = []


def check(name, ok, detail=""):
    RESULTS.append((name, ok, detail))
    print(f"{'PASS' if ok else 'FAIL'}  {name}  {detail}")


def req(method, path, body=None, token=None, headers=None):
    data = json.dumps(body).encode() if body is not None else None
    h = dict(headers or {})
    if data is not None:
        h["Content-Type"] = "application/json"
    if token:
        h["Authorization"] = f"Bearer {token}"
    r = urllib.request.Request(BASE + path, data=data, headers=h, method=method)
    try:
        with urllib.request.urlopen(r, timeout=10) as resp:
            raw = resp.read()
            try:
                return resp.status, json.loads(raw)
            except (json.JSONDecodeError, UnicodeDecodeError):
                return resp.status, raw
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            return e.code, json.loads(raw)
        except (json.JSONDecodeError, UnicodeDecodeError):
            return e.code, raw


def raw_req(method, path, body=None, token=None):
    """Like req(), but also returns the response headers."""
    data = json.dumps(body).encode() if body is not None else None
    h = {"Content-Type": "application/json"} if data is not None else {}
    if token:
        h["Authorization"] = f"Bearer {token}"
    r = urllib.request.Request(BASE + path, data=data, headers=h,
                               method=method)
    try:
        with urllib.request.urlopen(r, timeout=10) as resp:
            return resp.status, {k.lower(): v for k, v in resp.headers.items()}, resp.read()
    except urllib.error.HTTPError as e:
        return e.code, {k.lower(): v for k, v in e.headers.items()}, e.read()


def multipart_upload(token, content, filename, password,
                     extra_fields=None):
    import uuid
    boundary = "----fvtest" + uuid.uuid4().hex
    parts = []
    fields = [("password", password), ("label", "test"),
              ("category", "Test"), ("notes", "v2 test")]
    fields += list((extra_fields or {}).items())
    for name, value in fields:
        parts.append(f"--{boundary}\r\nContent-Disposition: form-data; "
                     f'name="{name}"\r\n\r\n{value}\r\n'.encode())
    parts.append(f"--{boundary}\r\nContent-Disposition: form-data; "
                 f'name="file"; filename="{filename}"\r\n'
                 f"Content-Type: text/plain\r\n\r\n".encode())
    parts.append(content)
    parts.append(f"\r\n--{boundary}--\r\n".encode())
    body = b"".join(parts)
    r = urllib.request.Request(
        BASE + "/api/files/upload", data=body, method="POST",
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}",
                 "Authorization": f"Bearer {token}"})
    try:
        with urllib.request.urlopen(r, timeout=10) as resp:
            return resp.status, json.loads(resp.read())
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            return e.code, json.loads(raw)
        except (json.JSONDecodeError, UnicodeDecodeError):
            return e.code, raw


def multipart_upload_many(token, files, password, extra_fields=None):
    """POST /api/files/upload-many with several files at once.

    files: list of (filename, bytes, content_type).
    """
    import uuid
    boundary = "----fvtest" + uuid.uuid4().hex
    parts = []
    fields = [("password", password)]
    fields += list((extra_fields or {}).items())
    for name, value in fields:
        parts.append(f"--{boundary}\r\nContent-Disposition: form-data; "
                     f'name="{name}"\r\n\r\n{value}\r\n'.encode())
    for filename, content, ctype in files:
        parts.append(f"--{boundary}\r\nContent-Disposition: form-data; "
                     f'name="files"; filename="{filename}"\r\n'
                     f"Content-Type: {ctype}\r\n\r\n".encode())
        parts.append(content)
        parts.append(b"\r\n")
    parts.append(f"--{boundary}--\r\n".encode())
    body = b"".join(parts)
    r = urllib.request.Request(
        BASE + "/api/files/upload-many", data=body, method="POST",
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}",
                 "Authorization": f"Bearer {token}"})
    try:
        with urllib.request.urlopen(r, timeout=10) as resp:
            return resp.status, json.loads(resp.read())
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            return e.code, json.loads(raw)
        except (json.JSONDecodeError, UnicodeDecodeError):
            return e.code, raw


def download(token, file_id, password, version=None):
    path = (f"/api/files/{file_id}/versions/{version}/download"
            if version else f"/api/files/{file_id}/download")
    dl_req = urllib.request.Request(
        BASE + path, data=json.dumps({"password": password}).encode(),
        headers={"Content-Type": "application/json",
                 "Authorization": f"Bearer {token}"}, method="POST")
    try:
        with urllib.request.urlopen(dl_req, timeout=10) as resp:
            return resp.status, resp.read(), {k.lower(): v for k, v in resp.headers.items()}
    except urllib.error.HTTPError as e:
        return e.code, e.read(), {k.lower(): v for k, v in e.headers.items()}


def download_zip(token, file_ids, password):
    """POST /api/files/download-zip — returns (status, raw bytes, headers)."""
    zip_req = urllib.request.Request(
        BASE + "/api/files/download-zip",
        data=json.dumps({"file_ids": file_ids,
                         "password": password}).encode(),
        headers={"Content-Type": "application/json",
                 "Authorization": f"Bearer {token}"}, method="POST")
    try:
        with urllib.request.urlopen(zip_req, timeout=10) as resp:
            return resp.status, resp.read(), {k.lower(): v for k, v in resp.headers.items()}
    except urllib.error.HTTPError as e:
        return e.code, e.read(), {k.lower(): v for k, v in e.headers.items()}


def upload_avatar(token, content, content_type, filename="avatar.png"):
    """POST /api/settings/avatar — multipart profile photo upload."""
    import uuid
    boundary = "----fvtest" + uuid.uuid4().hex
    body = (f"--{boundary}\r\nContent-Disposition: form-data; "
            f'name="avatar"; filename="{filename}"\r\n'
            f"Content-Type: {content_type}\r\n\r\n".encode()
            + content + f"\r\n--{boundary}--\r\n".encode())
    r = urllib.request.Request(
        BASE + "/api/settings/avatar", data=body, method="POST",
        headers={"Content-Type": f"multipart/form-data; boundary={boundary}",
                 "Authorization": f"Bearer {token}"})
    try:
        with urllib.request.urlopen(r, timeout=10) as resp:
            return resp.status, json.loads(resp.read())
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            return e.code, json.loads(raw)
        except (json.JSONDecodeError, UnicodeDecodeError):
            return e.code, raw


def get_avatar_raw(token):
    """GET /api/settings/avatar — returns (status, raw bytes, headers)."""
    r = urllib.request.Request(
        BASE + "/api/settings/avatar",
        headers={"Authorization": f"Bearer {token}"})
    try:
        with urllib.request.urlopen(r, timeout=10) as resp:
            return resp.status, resp.read(), {
                k.lower(): v for k, v in resp.headers.items()}
    except urllib.error.HTTPError as e:
        return e.code, e.read(), {
            k.lower(): v for k, v in e.headers.items()}


def login(username, password):
    s, body = req("POST", "/api/auth/login",
                  {"username": username, "password": password})
    return s, body


# --- WebAuthn test helpers (v3.0.0) -----------------------------------
# These build REAL WebAuthn payloads: a P-256 key is generated, the
# attestation object is CBOR-encoded and the assertion is signed
# with the private key. Nothing server-side is mocked — the server
# verifies the real signatures, challenges and counters.
import base64 as _b64mod
import hashlib as _hashlib


def _b64u(data: bytes) -> str:
    return _b64mod.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def _cbor_head(major: int, value: int) -> bytes:
    mt = major << 5
    if value < 24:
        return bytes([mt | value])
    if value < 256:
        return bytes([mt | 24, value])
    if value < 65536:
        return bytes([mt | 25]) + value.to_bytes(2, "big")
    if value < 2 ** 32:
        return bytes([mt | 26]) + value.to_bytes(4, "big")
    return bytes([mt | 27]) + value.to_bytes(8, "big")


def cbor_encode(obj) -> bytes:
    """Minimal CBOR encoder (ints, bytes, str, list, dict, bool)."""
    if obj is None:
        return b"\xf6"
    if obj is True:
        return b"\xf5"
    if obj is False:
        return b"\xf4"
    if isinstance(obj, int):
        if obj >= 0:
            return _cbor_head(0, obj)
        return _cbor_head(1, -1 - obj)
    if isinstance(obj, bytes):
        return _cbor_head(2, len(obj)) + obj
    if isinstance(obj, str):
        raw = obj.encode("utf-8")
        return _cbor_head(3, len(raw)) + raw
    if isinstance(obj, (list, tuple)):
        return _cbor_head(4, len(obj)) + b"".join(
            cbor_encode(x) for x in obj)
    if isinstance(obj, dict):
        out = _cbor_head(5, len(obj))
        for k, v in obj.items():
            out += cbor_encode(k) + cbor_encode(v)
        return out
    raise TypeError(f"cannot CBOR-encode {type(obj)}")


class FakePasskey:
    """A test authenticator: a P-256 key + a credential id. Builds
    the exact payloads a browser would send."""

    RP_ID = "127.0.0.1"
    ORIGIN = "http://127.0.0.1:8001"

    def __init__(self):
        from cryptography.hazmat.primitives.asymmetric import ec
        self.private_key = ec.generate_private_key(ec.SECP256R1())
        numbers = self.private_key.public_key().public_numbers()
        self.x = numbers.x.to_bytes(32, "big")
        self.y = numbers.y.to_bytes(32, "big")
        self.credential_id = os.urandom(16)
        self.counter = 0

    def _client_data(self, kind, challenge):
        return json.dumps({
            "type": f"webauthn.{kind}",
            "challenge": challenge,
            "origin": self.ORIGIN,
        }).encode("utf-8")

    def _auth_data(self, for_registration):
        rp_hash = _hashlib.sha256(self.RP_ID.encode()).digest()
        flags = 0x41 if for_registration else 0x01  # UP (+AT)
        data = rp_hash + bytes([flags]) + self.counter.to_bytes(4, "big")
        if for_registration:
            cose_key = cbor_encode(
                {1: 2, 3: -7, -1: 1, -2: self.x, -3: self.y})
            data += (b"\x00" * 16
                     + len(self.credential_id).to_bytes(2, "big")
                     + self.credential_id + cose_key)
        return data

    def registration_payload(self, challenge):
        client_data = self._client_data("create", challenge)
        auth_data = self._auth_data(for_registration=True)
        attestation = cbor_encode(
            {"fmt": "none", "attStmt": {}, "authData": auth_data})
        return {
            "id": _b64u(self.credential_id),
            "rawId": _b64u(self.credential_id),
            "type": "public-key",
            "response": {
                "attestationObject": _b64u(attestation),
                "clientDataJSON": _b64u(client_data),
            },
        }

    def authentication_payload(self, challenge, sign=True):
        from cryptography.hazmat.primitives import hashes
        from cryptography.hazmat.primitives.asymmetric import ec, utils
        self.counter += 1
        client_data = self._client_data("get", challenge)
        auth_data = self._auth_data(for_registration=False)
        signed = auth_data + _hashlib.sha256(client_data).digest()
        der = self.private_key.sign(signed, ec.ECDSA(hashes.SHA256()))
        r, s = utils.decode_dss_signature(der)
        signature = r.to_bytes(32, "big") + s.to_bytes(32, "big")
        if not sign:
            signature = b"\x00" * 64  # a bad signature on purpose
        return {
            "id": _b64u(self.credential_id),
            "rawId": _b64u(self.credential_id),
            "type": "public-key",
            "response": {
                "authenticatorData": _b64u(auth_data),
                "clientDataJSON": _b64u(client_data),
                "signature": _b64u(signature),
                "userHandle": None,
            },
        }


def register_user(username, password, base=BASE, **extra):
    """Register with username + password only (v2.5.0: no human
    check, no challenge, no honeypot — nothing extra needed)."""
    body = {"username": username, "password": password}
    body.update(extra)
    global BASE
    old = BASE
    BASE = base
    try:
        return req("POST", "/api/auth/register", body)
    finally:
        BASE = old


def start_server(port, extra_env):
    """Start a throwaway server on `port` with extra env vars."""
    tmp2 = tempfile.mkdtemp(prefix="fv-test-")
    env2 = dict(os.environ)
    env2["FILEVAULT_STORAGE"] = os.path.join(tmp2, "storage")
    env2["FILEVAULT_JWT_SECRET"] = "test-secret-for-v2-only"
    env2["FILEVAULT_RATE_LIMIT_AUTH_PER_MINUTE"] = "30"
    env2["FILEVAULT_RATE_LIMIT_SHARE_PER_MINUTE"] = "20"
    env2["FILEVAULT_MAX_UPLOAD_MB"] = "1"
    env2.update(extra_env)
    backend = os.path.join(os.path.dirname(__file__), "..", "backend")
    py = sys.executable
    proc = subprocess.Popen(
        [py, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1",
         "--port", str(port)], cwd=backend, env=env2,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    proc._fv_storage = env2["FILEVAULT_STORAGE"]  # test-only handle
    for _ in range(30):
        try:
            r = urllib.request.Request(f"http://127.0.0.1:{port}/api/health")
            with urllib.request.urlopen(r, timeout=5) as resp:
                if resp.status == 200:
                    break
        except urllib.error.HTTPError as e:
            # 403 means the server is up but this IP is blocked
            # (the manually-blocked-IP test) — that is "up" too.
            if e.code == 403:
                break
        except Exception:
            time.sleep(0.5)
    return proc


def req_on(port, method, path, body=None, token=None, headers=None):
    """req() against a server on another port."""
    global BASE
    old = BASE
    BASE = f"http://127.0.0.1:{port}"
    try:
        return req(method, path, body=body, token=token, headers=headers)
    finally:
        BASE = old


def multipart_upload_on(port, token, content, filename, password,
                        extra_fields=None):
    """multipart_upload() against a server on another port."""
    global BASE
    old = BASE
    BASE = f"http://127.0.0.1:{port}"
    try:
        return multipart_upload(token, content, filename, password,
                                extra_fields)
    finally:
        BASE = old


def download_on(port, token, file_id, password, version=None):
    """download() against a server on another port."""
    global BASE
    old = BASE
    BASE = f"http://127.0.0.1:{port}"
    try:
        return download(token, file_id, password, version)
    finally:
        BASE = old


# --- Fake S3 server (v3.0.0) -----------------------------------------
# Stands in for Cloudflare R2: records PUTs and serves GET/HEAD/
# DELETE for stored objects. Ignores the SigV4 signature — the
# point is to prove the app speaks S3 and falls back to local
# disk, not to re-verify AWS signing.
class FakeS3Handler:
    pass


def start_fake_s3(port):
    """Start a fake S3 (R2 stand-in) on `port`. Returns the server.

    Objects live in FakeS3Handler.store (key -> bytes) and every
    PUT key is recorded in FakeS3Handler.puts.
    """
    import threading
    from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

    class Handler(BaseHTTPRequestHandler):
        def _key(self):
            path = urllib.parse.urlparse(self.path).path.strip("/")
            parts = path.split("/", 1)
            return urllib.parse.unquote(parts[1]) if len(parts) == 2 else ""

        def do_PUT(self):
            length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(length)
            FakeS3Handler.store[self._key()] = body
            FakeS3Handler.puts.append(self._key())
            self.send_response(200)
            self.end_headers()

        def do_GET(self):
            data = FakeS3Handler.store.get(self._key())
            if data is None:
                self.send_response(404)
                self.end_headers()
                return
            self.send_response(200)
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)

        def do_HEAD(self):
            self.send_response(
                200 if self._key() in FakeS3Handler.store else 404)
            self.end_headers()

        def do_DELETE(self):
            FakeS3Handler.store.pop(self._key(), None)
            self.send_response(200)
            self.end_headers()

        def log_message(self, *args):
            pass

    FakeS3Handler.store = {}
    FakeS3Handler.puts = []
    server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server


def test_migration():
    """Enhancement 2: v1.1.0 JSON files -> SQLite, users/files survive."""
    tmp = tempfile.mkdtemp(prefix="fv-migrate-")
    storage = os.path.join(tmp, "storage")
    os.makedirs(os.path.join(storage, "metadata"))
    os.makedirs(os.path.join(storage, "audit"))
    os.makedirs(os.path.join(storage, "files"))
    # Fake v1.1.0 data: one user, one file (blob encrypted with the
    # same layout the server uses, so it stays decryptable).
    sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "backend"))
    from app.core.crypto import encrypt_file_bytes
    blob = encrypt_file_bytes(b"migrated file content", "MigPass123!")
    open(os.path.join(storage, "files", "migrated01.enc"), "wb").write(blob)
    json.dump({"carol": {"username": "carol",
                         "password_hash": "deadbeef$0123456789abcdef",
                         "created_at": "2026-12-06T10:00:00+00:00"}},
              open(os.path.join(storage, "users.json"), "w"))
    json.dump({"file_id": "migrated01", "owner": "carol",
               "filename": "old-note.txt", "size": 21,
               "content_type": "text/plain", "label": "", "category": "",
               "notes": "", "created_at": "2026-12-06T10:00:00+00:00"},
              open(os.path.join(storage, "metadata", "migrated01.json"), "w"))
    open(os.path.join(storage, "audit", "audit.jsonl"), "w").write(
        json.dumps({"timestamp": "2026-12-06T10:00:00+00:00",
                    "action": "upload", "user": "carol",
                    "file_id": "migrated01", "detail": "old-note.txt"}) + "\n")
    env = dict(os.environ)
    env["FILEVAULT_STORAGE"] = storage
    script = os.path.join(os.path.dirname(__file__), "..", "backend",
                          "scripts", "migrate_json_to_db.py")
    proc = subprocess.run([sys.executable, script], env=env,
                          capture_output=True, text=True, timeout=60)
    ok = proc.returncode == 0 and "1 users, 1 files" in proc.stdout
    check("migration imports JSON users/files/audit", ok, proc.stdout.strip())
    db_path = os.path.join(storage, "filevault.db")
    check("migration created the SQLite database",
          os.path.exists(db_path) and os.path.getsize(db_path) > 0)
    check("migration renamed blob to versioned name",
          os.path.exists(os.path.join(storage, "files", "migrated01_v1.enc")))
    # Run it again — it must be safe (idempotent, no duplicates).
    proc2 = subprocess.run([sys.executable, script], env=env,
                           capture_output=True, text=True, timeout=60)
    check("migration is idempotent (second run imports 0)",
          proc2.returncode == 0 and "0 users, 0 files" in proc2.stdout,
          proc2.stdout.strip())


async def websocket_event(token, trigger):
    """Connect to /ws, run trigger(), return the first message received."""
    import websockets
    async with websockets.connect(
            f"ws://127.0.0.1:8001/ws?token={token}") as ws:
        await asyncio.sleep(0.2)
        trigger()
        try:
            msg = await asyncio.wait_for(ws.recv(), timeout=10)
            return json.loads(msg)
        except asyncio.TimeoutError:
            return None


def main():
    test_migration()

    tmp = tempfile.mkdtemp(prefix="fv-test-")
    env = dict(os.environ)
    env["FILEVAULT_STORAGE"] = os.path.join(tmp, "storage")
    env["FILEVAULT_JWT_SECRET"] = "test-secret-for-v2-only"
    # Hardening (v2.1.0): small limits so the tests can hit them fast.
    env["FILEVAULT_RATE_LIMIT_AUTH_PER_MINUTE"] = "120"
    env["FILEVAULT_RATE_LIMIT_SHARE_PER_MINUTE"] = "20"
    env["FILEVAULT_MAX_UPLOAD_MB"] = "1"
    # Main server: firewall limits raised so the rate-limit test
    # (30 failed logins) does not auto-block the test IP. The
    # firewall itself is tested on separate servers, below.
    env["FILEVAULT_FIREWALL_FAILED_LOGIN_LIMIT"] = "1000"
    env["FILEVAULT_FIREWALL_RATE_LIMIT_HITS"] = "1000"
    backend = os.path.join(os.path.dirname(__file__), "..", "backend")
    py = sys.executable
    proc = subprocess.Popen(
        [py, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1",
         "--port", "8001"], cwd=backend, env=env,
        stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        for _ in range(30):
            try:
                s, _ = req("GET", "/api/health")
                if s == 200:
                    break
            except Exception:
                time.sleep(0.5)
        s, body = req("GET", "/api/health")
        check("health v5.0.3 (blob_storage: local)",
              s == 200 and body.get("version") == "5.0.3"
              and body.get("blob_storage") == "local",
              str(body))

        s, _ = req("GET", "/api/files")
        check("unauthenticated list rejected", s == 401, f"status={s}")
        s, _ = req("GET", "/api/files/usage")
        check("unauthenticated usage rejected", s == 401, f"status={s}")

        s, reg = register_user("alice", "AlicePass123!")
        check("register alice", s == 201, str(reg))
        s, _ = register_user("alice", "AlicePass123!")
        check("duplicate register rejected", s == 400, f"status={s}")
        s, bad = req("POST", "/api/auth/login",
                     {"username": "alice", "password": "wrongpass"})
        check("bad login rejected", s == 401, f"status={s}")
        s, login_body = login("alice", "AlicePass123!")
        token = login_body.get("access_token", "") if isinstance(login_body, dict) else ""
        check("login returns JWT", s == 200 and token.startswith("eyJ"),
              f"status={s}")
        s, me = req("GET", "/api/auth/me", token=token)
        check("GET /me (2FA off)", s == 200 and me.get("username") == "alice"
              and me.get("totp_enabled") is False, str(me))

        # --- Core files (v1.1.0 behaviour, now on the database) ---
        s, up = multipart_upload(token, ORIGINAL, "secret-note.txt",
                                 "FilePass123!")
        fid = up.get("file_id", "") if isinstance(up, dict) else ""
        check("upload encrypted file", s == 201 and bool(fid), str(up))
        s, files = req("GET", "/api/files", token=token)
        check("list shows 1 file", s == 200 and len(files) == 1
              and files[0]["filename"] == "secret-note.txt", str(files))
        s, meta = req("GET", f"/api/files/{fid}", token=token)
        check("get metadata", s == 200 and meta.get("size") == len(ORIGINAL),
              str(meta))
        s, downloaded, _ = download(token, fid, "FilePass123!")
        check("download round-trip matches original",
              s == 200 and downloaded == ORIGINAL, f"{len(downloaded)} bytes")
        s, _, _ = download(token, fid, "WrongPass123!")
        check("wrong file password rejected", s == 400, f"status={s}")

        s, _ = register_user("bob", "BobPass123!")
        s, login2_body = login("bob", "BobPass123!")
        bob = login2_body.get("access_token", "")
        s, _ = req("GET", f"/api/files/{fid}", token=bob)
        check("other user cannot see file", s == 404, f"status={s}")
        s, _, _ = download(bob, fid, "FilePass123!")
        check("other user cannot download file", s == 404, f"status={s}")

        # --- Edit file details (v4.3.0) ---
        s, edited = req("PATCH", f"/api/files/{fid}",
                        {"label": "My secret note", "category": "Personal",
                         "notes": "Updated after upload."}, token=token)
        check("edit file details updates label/category/notes",
              s == 200 and edited.get("label") == "My secret note"
              and edited.get("category") == "Personal"
              and edited.get("notes") == "Updated after upload.",
              str(edited))
        s, edited2 = req("PATCH", f"/api/files/{fid}",
                         {"label": "Renamed again"}, token=token)
        check("partial edit only changes the fields sent",
              s == 200 and edited2.get("label") == "Renamed again"
              and edited2.get("category") == "Personal"
              and edited2.get("notes") == "Updated after upload.",
              str(edited2))
        s, _ = req("PATCH", f"/api/files/{fid}",
                   {"label": "hacked"}, token=bob)
        check("other user cannot edit file details", s == 404,
              f"status={s}")
        s, _ = req("PATCH", "/api/files/does-not-exist",
                   {"label": "x"}, token=token)
        check("edit of a missing file rejected", s == 404, f"status={s}")
        # Put the original details back so later checks (e.g. the
        # usage category breakdown) still see the uploaded values.
        s, _ = req("PATCH", f"/api/files/{fid}",
                   {"label": "test", "category": "Test",
                    "notes": "v2 test"}, token=token)

        # --- Download selected as one ZIP (v4.4.0) ---
        zip_a = b"First file for the ZIP download.\n"
        zip_b = b"Second file for the ZIP download.\n"
        s, up_a = multipart_upload(token, zip_a, "zip-a.txt",
                                   "FilePass123!")
        zid_a = up_a.get("file_id", "") if isinstance(up_a, dict) else ""
        s, up_b = multipart_upload(token, zip_b, "zip-b.txt",
                                   "FilePass123!")
        zid_b = up_b.get("file_id", "") if isinstance(up_b, dict) else ""
        check("zip test files uploaded", s == 201 and zid_a and zid_b,
              f"a={zid_a} b={zid_b}")
        s, zip_bytes, zip_headers = download_zip(
            token, [zid_a, zid_b], "FilePass123!")
        zf = zipfile.ZipFile(io.BytesIO(zip_bytes)) if s == 200 else None
        check("download-zip returns a ZIP with both files",
              s == 200
              and zip_headers.get("content-type", "").startswith(
                  "application/zip")
              and zf is not None
              and sorted(zf.namelist()) == ["zip-a.txt", "zip-b.txt"]
              and zf.read("zip-a.txt") == zip_a
              and zf.read("zip-b.txt") == zip_b,
              f"status={s} names={zf.namelist() if zf else None}")
        s, _, _ = download_zip(token, [zid_a, zid_b], "WrongPass123!")
        check("download-zip with a wrong password rejected", s == 400,
              f"status={s}")
        # A third file under a different password: the ZIP still
        # comes back with the file that did decrypt, and the other
        # one is named in X-Zip-Skipped.
        s, up_c = multipart_upload(token, b"Other password file.\n",
                                   "zip-c.txt", "OtherPass123!")
        zid_c = up_c.get("file_id", "") if isinstance(up_c, dict) else ""
        s, zip_bytes, zip_headers = download_zip(
            token, [zid_a, zid_c], "FilePass123!")
        zf = zipfile.ZipFile(io.BytesIO(zip_bytes)) if s == 200 else None
        check("download-zip skips files that will not decrypt",
              s == 200 and zf is not None
              and zf.namelist() == ["zip-a.txt"]
              and "zip-c.txt" in zip_headers.get("x-zip-skipped", ""),
              f"status={s} skipped={zip_headers.get('x-zip-skipped')}")
        s, _, _ = download_zip(bob, [zid_a, zid_b], "FilePass123!")
        check("other user cannot download-zip", s == 404, f"status={s}")
        s, _, _ = download_zip(token, [], "FilePass123!")
        check("download-zip with no files rejected", s == 400,
              f"status={s}")
        # Clean up the three zip test files so later checks (list
        # count, storage usage) still see only secret-note.txt.
        for _zid in (zid_a, zid_b, zid_c):
            s, _ = req("DELETE", f"/api/files/{_zid}", token=token)
            check(f"zip test file {_zid[:8]} deleted", s == 200,
                  f"status={s}")

        # --- Make a copy (v4.5.0) ---
        s, dup = req("POST", f"/api/files/{fid}/duplicate", token=token)
        dup_id = dup.get("file_id", "") if isinstance(dup, dict) else ""
        check("duplicate creates a copy with a (copy) name",
              s == 201 and dup_id and dup_id != fid
              and dup.get("filename") == "secret-note (copy).txt"
              and dup.get("label") == "test"
              and dup.get("category") == "Test",
              f"status={s} {dup}")
        s, dl_dup, _ = download(token, dup_id, "FilePass123!")
        check("copy downloads with the same file password",
              s == 200 and dl_dup == ORIGINAL, f"status={s}")
        s, dup2 = req("POST", f"/api/files/{fid}/duplicate", token=token)
        dup2_id = dup2.get("file_id", "") if isinstance(dup2, dict) else ""
        check("second copy is named (copy 2)",
              s == 201
              and dup2.get("filename") == "secret-note (copy 2).txt",
              f"status={s} {dup2}")
        s, _ = req("POST", f"/api/files/{fid}/duplicate", token=bob)
        check("other user cannot duplicate file", s == 404,
              f"status={s}")
        s, _ = req("POST", "/api/files/does-not-exist/duplicate",
                   token=token)
        check("duplicate of a missing file rejected", s == 404,
              f"status={s}")
        # Clean up both copies so later checks (list count, storage
        # usage) still see only secret-note.txt.
        for _did in (dup_id, dup2_id):
            s, _ = req("DELETE", f"/api/files/{_did}", token=token)
            check(f"copy {_did[:8]} deleted", s == 200,
                  f"status={s}")

        # --- Export file list as CSV (v4.6.0) ---
        # Give the file a formula-like label first: the export must
        # escape it so a spreadsheet cannot run it as a formula.
        s, _ = req("PATCH", f"/api/files/{fid}",
                   {"label": "=2+2"}, token=token)
        s, exp_headers, exp_raw = raw_req(
            "GET", "/api/files/export.csv", token=token)
        exp_rows = list(csv.reader(io.StringIO(
            exp_raw.decode("utf-8")))) if s == 200 else []
        check("export.csv returns header + one row for the file",
              s == 200
              and exp_headers.get("content-type", "").startswith(
                  "text/csv")
              and "vault-files.csv" in exp_headers.get(
                  "content-disposition", "")
              and len(exp_rows) == 2
              and exp_rows[0][:3] == ["filename", "label", "category"]
              and exp_rows[1][0] == "secret-note.txt"
              and exp_rows[1][2] == "Test"
              and exp_rows[1][3] == str(len(ORIGINAL)),
              f"status={s} rows={exp_rows}")
        check("export.csv escapes formula-like cells, leaks no content",
              len(exp_rows) == 2 and exp_rows[1][1] == "'=2+2"
              and b"eagle flies" not in exp_raw
              and b"FilePass123" not in exp_raw,
              f"label={exp_rows[1][1] if len(exp_rows) == 2 else None}")
        s, _, bob_raw = raw_req("GET", "/api/files/export.csv",
                                token=bob)
        bob_rows = list(csv.reader(io.StringIO(
            bob_raw.decode("utf-8")))) if s == 200 else []
        check("other user's export.csv has only the header",
              s == 200 and len(bob_rows) == 1
              and b"secret-note" not in bob_raw,
              f"status={s} rows={bob_rows}")
        s, _, _ = raw_req("GET", "/api/files/export.csv")
        check("unauthenticated export.csv rejected", s == 401,
              f"status={s}")

        # --- Export activity log as CSV (v5.0.1) ---
        s, aud_headers, aud_raw = raw_req(
            "GET", "/api/files/audit.csv", token=token)
        aud_rows = list(csv.reader(io.StringIO(
            aud_raw.decode("utf-8")))) if s == 200 else []
        aud_actions = [r[1] for r in aud_rows[1:]] if aud_rows else []
        check("audit.csv returns header + own activity rows",
              s == 200
              and aud_headers.get("content-type", "").startswith(
                  "text/csv")
              and "vault-activity.csv" in aud_headers.get(
                  "content-disposition", "")
              and aud_rows[:1] == [["timestamp", "action",
                                     "file_id", "detail"]]
              and "upload" in aud_actions
              and "export_csv" in aud_actions,
              f"status={s} actions={aud_actions[:8]}")
        check("audit.csv leaks no file content or passwords",
              b"eagle flies" not in aud_raw
              and b"FilePass123" not in aud_raw
              and b"AlicePass123" not in aud_raw,
              "content/password found in audit.csv")
        s, _, bob_aud_raw = raw_req("GET", "/api/files/audit.csv",
                                    token=bob)
        check("other user's audit.csv has none of alice's activity",
              s == 200 and b"secret-note" not in bob_aud_raw,
              f"status={s}")
        s, _, _ = raw_req("GET", "/api/files/audit.csv")
        check("unauthenticated audit.csv rejected", s == 401,
              f"status={s}")
        # --- Set label for selected (v5.0.2) ---
        s, lab = req("POST", "/api/files/label-many",
                     {"file_ids": [fid, fid], "label": "bulk-tag"},
                     token=token)
        s2, lab_meta = req("GET", f"/api/files/{fid}", token=token)
        check("label-many sets label, duplicates counted once",
              s == 200 and lab.get("label") == "bulk-tag"
              and lab.get("updated") == 1
              and s2 == 200 and lab_meta.get("label") == "bulk-tag",
              f"status={s} {lab}")
        s, _ = req("POST", "/api/files/label-many",
                   {"file_ids": [], "label": "x"}, token=token)
        check("label-many empty selection is 400", s == 400,
              f"status={s}")
        s, _ = req("POST", "/api/files/label-many",
                   {"file_ids": [fid], "label": "hacked"}, token=bob)
        s2, lab_meta = req("GET", f"/api/files/{fid}", token=token)
        check("other user label-many is 404, no partial update",
              s == 404 and lab_meta.get("label") == "bulk-tag",
              f"status={s} label={lab_meta.get('label')}")
        s, _ = req("POST", "/api/files/label-many",
                   {"file_ids": [fid], "label": "x"})
        check("unauthenticated label-many rejected", s == 401,
              f"status={s}")
        s, lab = req("POST", "/api/files/label-many",
                     {"file_ids": [fid], "label": "  "}, token=token)
        s2, lab_meta = req("GET", f"/api/files/{fid}", token=token)
        check("label-many empty label clears it",
              s == 200 and lab.get("label") == ""
              and lab_meta.get("label") == "",
              f"status={s} {lab}")
        # Restore the label later checks expect.
        s, _ = req("PATCH", f"/api/files/{fid}",
                   {"label": "test"}, token=token)

        # --- Vault insights (v5.0.3) ---
        s, ins = req("GET", "/api/files/insights", token=token)
        check("insights reports largest file and organisation counts",
              s == 200 and ins.get("file_count", 0) >= 1
              and (ins.get("largest_file") or {}).get("filename")
              and ins.get("unlabelled_count", -1) >= 0
              and ins.get("uncategorised_count", -1) >= 0
              and ins.get("old_version_bytes", -1) >= 0
              and ins.get("active_share_count", -1) >= 0,
              f"status={s} {ins}")
        check("insights leaks no content or passwords",
              "eagle flies" not in str(ins)
              and "FilePass123" not in str(ins), str(ins)[:200])
        s, bob_ins = req("GET", "/api/files/insights",
                         token=bob)
        check("other user's insights exclude alice's files",
              s == 200
              and "secret-note" not in str(bob_ins)
              and "renamed-note" not in str(bob_ins),
              f"status={s} {bob_ins}")
        s, _ = req("GET", "/api/files/insights")
        check("unauthenticated insights rejected", s == 401,
              f"status={s}")

        # --- Rename a file (v4.7.0) ---
        s, renamed = req("PATCH", f"/api/files/{fid}",
                         {"filename": "renamed-note.txt"}, token=token)
        check("rename changes the stored filename only",
              s == 200 and renamed.get("filename") == "renamed-note.txt"
              and renamed.get("label") == "test",
              f"status={s} {renamed}")
        s, dl_renamed, _ = download(token, fid, "FilePass123!")
        check("renamed file still downloads with the same password",
              s == 200 and dl_renamed == ORIGINAL, f"status={s}")
        s, up_other = multipart_upload(token, b"Other file.\n",
                                       "other-note.txt", "FilePass123!")
        other_id = up_other.get("file_id", "") if isinstance(up_other, dict) else ""
        s, _ = req("PATCH", f"/api/files/{fid}",
                   {"filename": "other-note.txt"}, token=token)
        check("rename to a name another file uses is 409", s == 409,
              f"status={s}")
        s, _ = req("PATCH", f"/api/files/{fid}",
                   {"filename": "   "}, token=token)
        check("rename to an empty name is 400", s == 400, f"status={s}")
        s, _ = req("PATCH", f"/api/files/{fid}",
                   {"filename": "hacked.txt"}, token=bob)
        check("other user cannot rename file", s == 404, f"status={s}")
        s, _ = req("DELETE", f"/api/files/{other_id}", token=token)
        check("rename clash test file deleted", s == 200, f"status={s}")
        # Rename back so the versioning checks below (same-name
        # upload) still target secret-note.txt.
        s, back = req("PATCH", f"/api/files/{fid}",
                      {"filename": "secret-note.txt"}, token=token)
        check("rename back to the original name works",
              s == 200 and back.get("filename") == "secret-note.txt",
              f"status={s} {back}")

        # --- Pin a file (v4.8.0) ---
        s, pinned = req("POST", f"/api/files/{fid}/pin",
                        {"pinned": True}, token=token)
        check("pin marks the file pinned",
              s == 200 and pinned.get("pinned") is True,
              f"status={s} {pinned}")
        s, pinned2 = req("POST", f"/api/files/{fid}/pin",
                         {"pinned": True}, token=token)
        check("pinning again is idempotent",
              s == 200 and pinned2.get("pinned") is True,
              f"status={s}")
        s, files_pin = req("GET", "/api/files", token=token)
        check("list shows the pinned flag",
              s == 200 and any(f.get("pinned") for f in files_pin
                               if f["file_id"] == fid),
              str(files_pin))
        s, _ = req("POST", f"/api/files/{fid}/pin",
                   {"pinned": True}, token=bob)
        check("other user cannot pin file", s == 404, f"status={s}")
        s, _ = req("POST", f"/api/files/{fid}/pin", {"pinned": True})
        check("unauthenticated pin rejected", s == 401,
              f"status={s}")
        s, unpinned = req("POST", f"/api/files/{fid}/pin",
                          {"pinned": False}, token=token)
        check("unpin clears the pinned flag",
              s == 200 and unpinned.get("pinned") is False,
              f"status={s} {unpinned}")
        s, dl_pin, _ = download(token, fid, "FilePass123!")
        check("pin/unpin leaves download working",
              s == 200 and dl_pin == ORIGINAL, f"status={s}")

        # --- Pin/unpin selected (v4.9.0) ---
        s, up_bulk = multipart_upload(token, b"Bulk pin file.\n",
                                      "bulk-pin.txt", "FilePass123!")
        bulk_id = up_bulk.get("file_id", "") if isinstance(up_bulk, dict) else ""
        check("bulk-pin test file uploaded", s == 201 and bool(bulk_id),
              f"status={s} {up_bulk}")
        s, pin_many = req("POST", "/api/files/pin-many",
                          {"file_ids": [fid, bulk_id, fid],
                           "pinned": True}, token=token)
        check("pin-many pins every selected file (duplicates once)",
              s == 200 and pin_many.get("pinned") is True
              and pin_many.get("updated") == 2,
              f"status={s} {pin_many}")
        s, files_bulk = req("GET", "/api/files", token=token)
        check("list shows both files pinned after pin-many",
              s == 200 and all(f.get("pinned") for f in files_bulk
                               if f["file_id"] in (fid, bulk_id)),
              str(files_bulk))
        s, _ = req("POST", "/api/files/pin-many",
                   {"file_ids": [], "pinned": True}, token=token)
        check("pin-many with no selection is 400", s == 400,
              f"status={s}")
        s, _ = req("POST", "/api/files/pin-many",
                   {"file_ids": [bulk_id, fid], "pinned": False},
                   token=bob)
        check("other user cannot pin-many alice's files", s == 404,
              f"status={s}")
        s, files_bulk = req("GET", "/api/files", token=token)
        check("failed pin-many made no partial update",
              s == 200 and all(f.get("pinned") for f in files_bulk
                               if f["file_id"] in (fid, bulk_id)),
              str(files_bulk))
        s, _ = req("POST", "/api/files/pin-many",
                   {"file_ids": [fid], "pinned": True})
        check("unauthenticated pin-many rejected", s == 401,
              f"status={s}")
        s, unpin_many = req("POST", "/api/files/pin-many",
                            {"file_ids": [fid, bulk_id],
                             "pinned": False}, token=token)
        check("unpin-many unpins every selected file",
              s == 200 and unpin_many.get("pinned") is False
              and unpin_many.get("updated") == 2,
              f"status={s} {unpin_many}")
        s, files_bulk = req("GET", "/api/files", token=token)
        check("list shows both files unpinned after unpin-many",
              s == 200 and not any(f.get("pinned") for f in files_bulk
                                   if f["file_id"] in (fid, bulk_id)),
              str(files_bulk))
        s, _ = req("DELETE", f"/api/files/{bulk_id}", token=token)
        check("bulk-pin test file deleted", s == 200, f"status={s}")

        # --- Set category for selected (v4.10.0) ---
        s, up_cat = multipart_upload(token, b"Category file.\n",
                                     "cat-file.txt", "FilePass123!")
        cat_id = up_cat.get("file_id", "") if isinstance(up_cat, dict) else ""
        check("category test file uploaded", s == 201 and bool(cat_id),
              f"status={s} {up_cat}")
        s, cat_many = req("POST", "/api/files/category-many",
                          {"file_ids": [fid, cat_id, fid],
                           "category": "  Study  "}, token=token)
        check("category-many sets category on every selected file",
              s == 200 and cat_many.get("category") == "Study"
              and cat_many.get("updated") == 2,
              f"status={s} {cat_many}")
        s, files_cat = req("GET", "/api/files", token=token)
        check("list shows new category on both files",
              s == 200 and all(f.get("category") == "Study"
                               for f in files_cat
                               if f["file_id"] in (fid, cat_id)),
              str(files_cat))
        s, _ = req("POST", "/api/files/category-many",
                   {"file_ids": [], "category": "X"}, token=token)
        check("category-many with no selection is 400", s == 400,
              f"status={s}")
        s, _ = req("POST", "/api/files/category-many",
                   {"file_ids": [cat_id, fid], "category": "Hacked"},
                   token=bob)
        check("other user cannot category-many alice's files",
              s == 404, f"status={s}")
        s, files_cat = req("GET", "/api/files", token=token)
        check("failed category-many made no partial update",
              s == 200 and all(f.get("category") == "Study"
                               for f in files_cat
                               if f["file_id"] in (fid, cat_id)),
              str(files_cat))
        s, _ = req("POST", "/api/files/category-many",
                   {"file_ids": [fid], "category": "X"})
        check("unauthenticated category-many rejected", s == 401,
              f"status={s}")
        s, cat_clear = req("POST", "/api/files/category-many",
                           {"file_ids": [fid, cat_id], "category": ""},
                           token=token)
        check("category-many with empty category clears it",
              s == 200 and cat_clear.get("category") == ""
              and cat_clear.get("updated") == 2,
              f"status={s} {cat_clear}")
        s, dl_cat, _ = download(token, cat_id, "FilePass123!")
        check("category-many leaves download working",
              s == 200 and dl_cat == b"Category file.\n",
              f"status={s}")
        s, _ = req("DELETE", f"/api/files/{cat_id}", token=token)
        check("category test file deleted", s == 200, f"status={s}")
        # Restore the original category for later usage checks.
        req("PATCH", f"/api/files/{fid}", {"category": "Test"},
            token=token)

        # --- Make copies of selected (v4.11.0) ---
        s, up_dup = multipart_upload(token, b"Duplicate file.\n",
                                     "dup-file.txt", "FilePass123!")
        dup_id = up_dup.get("file_id", "") if isinstance(up_dup, dict) else ""
        check("duplicate-many test file uploaded",
              s == 201 and bool(dup_id), f"status={s} {up_dup}")
        s, dup_many = req("POST", "/api/files/duplicate-many",
                          {"file_ids": [fid, dup_id, fid]},
                          token=token)
        copies = dup_many.get("copies", []) if isinstance(dup_many, dict) else []
        copy_names = sorted(c.get("filename", "") for c in copies)
        check("duplicate-many copies every selected file once",
              s == 201 and dup_many.get("copied") == 2
              and copy_names == ["dup-file (copy).txt",
                                 "secret-note (copy).txt"],
              f"status={s} {dup_many}")
        copy_by_name = {c.get("filename"): c.get("file_id")
                        for c in copies}
        s, dl_copy, _ = download(
            token, copy_by_name.get("secret-note (copy).txt", ""),
            "FilePass123!")
        check("duplicate-many copy downloads with same password",
              s == 200 and dl_copy == ORIGINAL, f"status={s}")
        s, dl_copy2, _ = download(
            token, copy_by_name.get("dup-file (copy).txt", ""),
            "FilePass123!")
        check("duplicate-many second copy has its own content",
              s == 200 and dl_copy2 == b"Duplicate file.\n",
              f"status={s}")
        s, _ = req("POST", "/api/files/duplicate-many",
                   {"file_ids": []}, token=token)
        check("duplicate-many with no selection is 400", s == 400,
              f"status={s}")
        s, files_before = req("GET", "/api/files", token=token)
        s, _ = req("POST", "/api/files/duplicate-many",
                   {"file_ids": [dup_id, fid]}, token=bob)
        check("other user cannot duplicate-many alice's files",
              s == 404, f"status={s}")
        s, files_after = req("GET", "/api/files", token=token)
        check("failed duplicate-many made no partial copies",
              s == 200 and len(files_after) == len(files_before),
              f"before={len(files_before)} after={len(files_after)}")
        s, _ = req("POST", "/api/files/duplicate-many",
                   {"file_ids": [fid]})
        check("unauthenticated duplicate-many rejected", s == 401,
              f"status={s}")
        for c in copies:
            req("DELETE", f"/api/files/{c['file_id']}", token=token)
        s, _ = req("DELETE", f"/api/files/{dup_id}", token=token)
        check("duplicate-many test files deleted", s == 200,
              f"status={s}")

        # --- Versioning (Enhancement 5) ---
        s, up2 = multipart_upload(token, V2_CONTENT, "secret-note.txt",
                                  "FilePass123!")
        check("same-name upload adds a version (same file_id)",
              s == 201 and up2.get("file_id") == fid
              and up2.get("current_version") == 2, str(up2))
        s, files = req("GET", "/api/files", token=token)
        check("list still shows 1 file after versioning",
              s == 200 and len(files) == 1, str(files))
        s, versions = req("GET", f"/api/files/{fid}/versions", token=token)
        check("versions list has v1 and v2",
              s == 200 and [v["version"] for v in versions] == [1, 2],
              str(versions))
        s, dl1, _ = download(token, fid, "FilePass123!", version=1)
        check("download v1 returns the original content",
              s == 200 and dl1 == ORIGINAL, f"{len(dl1)} bytes")
        s, dl2, _ = download(token, fid, "FilePass123!")
        check("download latest returns v2 content",
              s == 200 and dl2 == V2_CONTENT, f"{len(dl2)} bytes")
        s, restored = req("POST", f"/api/files/{fid}/versions/1/restore",
                          token=token)
        check("restore v1 makes it current",
              s == 200 and restored.get("current_version") == 1, str(restored))
        s, dlr, _ = download(token, fid, "FilePass123!")
        check("download after restore returns v1 content",
              s == 200 and dlr == ORIGINAL, f"{len(dlr)} bytes")
        s, _ = req("POST", f"/api/files/{fid}/versions/9/restore",
                   token=token)
        check("restore of a missing version rejected", s == 404,
              f"status={s}")

        # --- Storage usage (v2.6.0) ---
        s, u = req("GET", "/api/files/usage", token=token)
        check("usage: 1 file, current bytes = latest version, "
              "all versions counted",
              s == 200 and u.get("file_count") == 1
              and u.get("total_bytes") == len(V2_CONTENT)
              and u.get("total_versions") == 2
              and u.get("total_version_bytes")
              == len(ORIGINAL) + len(V2_CONTENT),
              str(u))
        check("usage: category breakdown matches the upload",
              s == 200 and u.get("by_category", {}).get(
                  "Test", {}).get("files") == 1
              and u.get("by_category", {}).get(
                  "Test", {}).get("bytes") == len(V2_CONTENT),
              str(u.get("by_category")))
        s, u_bob = req("GET", "/api/files/usage", token=bob)
        check("usage is per-user: bob has 0 files",
              s == 200 and u_bob.get("file_count") == 0
              and u_bob.get("total_bytes") == 0
              and u_bob.get("total_versions") == 0, str(u_bob))

        # --- Sharing (Enhancement 3) ---
        s, bad_share = req("POST", f"/api/files/{fid}/share",
                           {"password": "SharePass123!",
                            "file_password": "WrongPass123!"},
                           token=token)
        check("share with wrong file password rejected", s == 400,
              f"status={s}")
        s, share = req("POST", f"/api/files/{fid}/share",
                       {"password": "SharePass123!",
                        "file_password": "FilePass123!",
                        "expires_in_hours": 72}, token=token)
        share_token = share.get("token", "") if isinstance(share, dict) else ""
        check("share link created", s == 201 and bool(share_token), str(share))
        # v5.0.0 — Shared view endpoint + per-file share list.
        s, all_shares = req("GET", "/api/files/shares", token=token)
        check("GET /api/files/shares lists own links with filename (v5.0.0)",
              s == 200 and any(
                  x.get("token") == share_token
                  and x.get("filename") == "secret-note.txt"
                  for x in all_shares), str(all_shares)[:200])
        s, file_shares = req("GET", f"/api/files/{fid}/shares",
                             token=token)
        check("per-file share list only has that file's links (v5.0.0)",
              s == 200 and file_shares
              and all(x.get("file_id") == fid for x in file_shares),
              str(file_shares)[:200])
        s, _ = req("GET", "/api/files/shares")
        check("GET /api/files/shares rejects unauthenticated (v5.0.0)",
              s == 401, f"status={s}")
        s, info = req("GET", f"/s/{share_token}")
        check("public share info works (no login)",
              s == 200 and info.get("filename") == "secret-note.txt",
              str(info))
        s, _ = req("POST", f"/s/{share_token}/download",
                   {"password": "WrongShare123!"})
        check("share download with wrong password rejected", s == 400,
              f"status={s}")
        s, shared = req("POST", f"/s/{share_token}/download",
                        {"password": "SharePass123!"})
        check("share download returns the file",
              s == 200 and shared == ORIGINAL, f"{len(shared)} bytes")
        s, info = req("GET", f"/s/{share_token}")
        check("share download count increased",
              s == 200 and info.get("download_count") == 1, str(info))
        # Expired link: created with a negative expiry.
        s, exp_share = req("POST", f"/api/files/{fid}/share",
                           {"password": "SharePass123!",
                            "file_password": "FilePass123!",
                            "expires_in_hours": -1}, token=token)
        exp_token = exp_share.get("token", "")
        s, _ = req("GET", f"/s/{exp_token}")
        check("expired share link rejected", s == 404, f"status={s}")
        # Revoke.
        s, _ = req("DELETE", f"/api/files/{fid}/shares/{share_token}",
                   token=token)
        check("share link revoked", s == 200, f"status={s}")
        s, _ = req("GET", f"/s/{share_token}")
        check("revoked share link rejected", s == 404, f"status={s}")

        # --- Client-side encryption (WebCrypto-compatible) ---
        sys.path.insert(0, backend)
        from app.core.crypto import decrypt_file_bytes, encrypt_file_bytes
        browser_blob = encrypt_file_bytes(b"browser secret", "BrowserPass1!")
        s, up3 = multipart_upload(token, browser_blob, "browser-note.txt",
                                  "BrowserPass1!",
                                  extra_fields={"client_encrypted": "true"})
        bfid = up3.get("file_id", "") if isinstance(up3, dict) else ""
        check("browser-encrypted upload stored",
              s == 201 and up3.get("client_encrypted") is True, str(up3))
        s, raw_blob, headers = download(token, bfid, "BrowserPass1!")
        check("browser-encrypted download returns the blob untouched",
              s == 200 and headers.get("x-client-encrypted") == "true"
              and raw_blob == browser_blob, f"{len(raw_blob)} bytes")
        check("browser blob decrypts in Python to the original",
              decrypt_file_bytes(raw_blob, "BrowserPass1!")
              == b"browser secret")

        # --- Real-time sync (Enhancement 6) ---
        def _trigger():
            multipart_upload(token, b"live sync file", "live.txt",
                             "FilePass123!")
        event = asyncio.run(websocket_event(token, _trigger))
        check("WebSocket receives file_changed on upload",
              event is not None and event.get("type") == "file_changed"
              and event.get("action") == "upload"
              and event.get("filename") == "live.txt", str(event))
        s, _ = req("GET", "/api/files", token=token)
        check("live file is in the list after the sync event",
              s == 200 and any(f["filename"] == "live.txt" for f in _),
              "")

        # --- Audit log via the API (Enhancement 2) ---
        s, audit_rows = req("GET", "/api/files/audit", token=token)
        actions = [r["action"] for r in audit_rows] if s == 200 else []
        check("audit log via API recorded actions",
              {"register", "login", "upload", "download", "share_create",
               "share_download", "restore"} <= set(actions), str(actions))

        # --- Website frontend (v3.0.0: React app, built bundle) ---
        s, html = req("GET", "/")
        check("frontend shell served (React root + bundle script)",
              s == 200 and b'<div id="root">' in html
              and b'/dist/bundle.js' in html
              and b"VAULT v5.0.3" in html,
              f"status={s}")
        s, bundle = req("GET", "/dist/bundle.js")
        check("React bundle served and is a real bundle (>50 KB)",
              s == 200 and len(bundle) > 50_000,
              f"status={s} len={len(bundle) if isinstance(bundle, bytes) else '?'}")
        check("VAULT armor look in the bundle: VAULT caps, shield "
              "mark, gold accent, app titles",
              b"VAULT" in bundle
              and b"shield-mark" in bundle
              and b"appTitle" in bundle
              and b"dashTitle" in bundle,
              f"status={s}")
        s, _css = req("GET", "/styles/app.css")
        check("gold armor CSS: jet black + gold, no blue default accent",
              s == 200 and b"#c9a227" in _css
              and b"#5b8cff" not in _css
              and b"--control-h: 48px" in _css, f"status={s}")

        check("frontend is multi-page: landing/login, register, "
              "2FA, v5 app shell panels (in the bundle)",
              all(x in bundle for x in (
                  b"view-login", b"view-register",
                  b"view-twofa", b"view-dashboard",
                  b"menuBtn", b"menuDrop",
                  b"panel-home", b"panel-upload", b"panel-recent",
                  b"panel-all", b"panel-shared", b"panel-activity",
                  b"panel-settings", b"panel-about",
                  b"Everything inside", b"How it works")),
              "some view/panel id missing from the bundle")
        check("biometric unlock UI is in the bundle (login button + "
              "Settings register, hidden without WebAuthn support)",
              b"Unlock with fingerprint" in bundle
              and b"passkeyRegisterBtn" in bundle
              and b"biometricLoginBtn" in bundle,
              "passkey UI missing from the bundle")
        check("built bundle is checked into the repo "
              "(frontend/dist/bundle.js exists on disk)",
              os.path.exists(os.path.join(
                  os.path.dirname(__file__), "..", "frontend",
                  "dist", "bundle.js")),
              "dist/bundle.js missing — run frontend/build.sh")

        # --- 2FA (Enhancement 4) ---
        import pyotp
        s, setup = req("POST", "/api/auth/2fa/setup", token=token)
        secret = setup.get("secret", "") if isinstance(setup, dict) else ""
        check("2FA setup returns a secret and QR code",
              s == 200 and len(secret) >= 16
              and setup.get("qr_png_base64"), str(setup)[:120])
        s, _ = req("POST", "/api/auth/2fa/enable", {"code": "000000"},
                   token=token)
        check("2FA enable with a wrong code rejected", s == 400,
              f"status={s}")
        code = pyotp.TOTP(secret).now()
        s, enabled = req("POST", "/api/auth/2fa/enable", {"code": code},
                         token=token)
        backup_codes = enabled.get("backup_codes", []) \
            if isinstance(enabled, dict) else []
        check("2FA enabled, backup codes issued",
              s == 200 and len(backup_codes) == 8, str(enabled)[:120])
        s, me = req("GET", "/api/auth/me", token=token)
        check("GET /me shows 2FA on",
              s == 200 and me.get("totp_enabled") is True, str(me))
        s, st = req("GET", "/api/auth/2fa/status", token=token)
        check("GET /2fa/status shows 2FA on",
              s == 200 and st.get("totp_enabled") is True, str(st))
        s, step1 = login("alice", "AlicePass123!")
        check("login with 2FA on asks for a second factor",
              s == 200 and step1.get("requires_2fa") is True
              and "access_token" not in step1, str(step1))
        check("login with 2FA on returns a challenge token",
              bool(step1.get("challenge_token")), str(step1)[:80])
        challenge = step1.get("challenge_token", "")
        s, _ = req("POST", "/api/auth/login/2fa",
                   {"challenge_token": "bad-token", "code": "123456"})
        check("2FA login with a bad challenge token rejected", s == 401,
              f"status={s}")
        s, _ = req("POST", "/api/auth/login/2fa",
                   {"username": "alice", "code": "000000"})
        check("2FA login with a wrong code rejected", s == 401,
              f"status={s}")
        s, step2 = req("POST", "/api/auth/login/2fa",
                       {"challenge_token": challenge,
                        "code": pyotp.TOTP(secret).now()})
        token2 = step2.get("access_token", "") if isinstance(step2, dict) else ""
        check("2FA login with challenge token + code returns a JWT",
              s == 200 and token2.startswith("eyJ"), f"status={s}")
        s, _ = req("POST", "/api/auth/login/2fa",
                   {"challenge_token": challenge,
                    "code": pyotp.TOTP(secret).now()})
        check("a used challenge token cannot be replayed", s == 401,
              f"status={s}")
        # Backup code: works once, then is consumed.
        s, step3 = req("POST", "/api/auth/login/2fa",
                       {"username": "alice",
                        "backup_code": backup_codes[0]})
        check("backup code login works",
              s == 200 and step3.get("access_token", "").startswith("eyJ"),
              f"status={s}")
        s, _ = req("POST", "/api/auth/login/2fa",
                   {"username": "alice",
                    "backup_code": backup_codes[0]})
        check("used backup code is rejected (one-time use)", s == 401,
              f"status={s}")
        # Disable 2FA again so the account is back to plain login.
        s, _ = req("POST", "/api/auth/2fa/disable",
                   {"password": "AlicePass123!"}, token=token2)
        check("2FA disabled with the account password", s == 200,
              f"status={s}")
        s, st = req("GET", "/api/auth/2fa/status", token=token2)
        check("GET /2fa/status shows 2FA off after disable",
              s == 200 and st.get("totp_enabled") is False, str(st))
        s, step4 = login("alice", "AlicePass123!")
        check("login works normally again after disabling 2FA",
              s == 200 and "access_token" in step4, str(step4))
        # Enable again, then disable with a TOTP code (no password).
        s, setup2 = req("POST", "/api/auth/2fa/setup", token=token2)
        secret2 = setup2.get("secret", "")
        s, _ = req("POST", "/api/auth/2fa/enable",
                   {"code": pyotp.TOTP(secret2).now()}, token=token2)
        check("2FA enabled a second time", s == 200, f"status={s}")
        s, _ = req("POST", "/api/auth/2fa/disable",
                   {"code": pyotp.TOTP(secret2).now()}, token=token2)
        check("2FA disabled with an authenticator code", s == 200,
              f"status={s}")
        s, step5 = login("alice", "AlicePass123!")
        check("plain login works after code-based disable",
              s == 200 and "access_token" in step5, str(step5))


        # --- Username & password rules (v2.2.0) ---
        s, avail = req("GET", "/api/auth/username-available?username=alice")
        check("username-available: taken name is not available",
              s == 200 and avail.get("available") is False
              and "taken" in (avail.get("reason") or ""), str(avail))
        s, avail = req("GET",
                       "/api/auth/username-available?username=brand.new_name2")
        check("username-available: free name is available",
              s == 200 and avail.get("available") is True, str(avail))
        s, avail = req("GET",
                       "/api/auth/username-available?username=bad%20name")
        check("username-available: name with a space is invalid",
              s == 200 and avail.get("available") is False, str(avail))
        for weak, why in [
                ("Short1!", "too short"),
                ("LongPassword!", "no number"),
                ("LongPass123", "no special character"),
                ("12345678!", "no letter")]:
            s, body = register_user("weakuser", weak)
            check(f"weak password rejected ({why})",
                  s == 400 and why.split()[-1] in str(body).lower()
                  or s == 400 and "must contain" in str(body)
                  or s == 400 and "at least 8" in str(body),
                  f"status={s} {body}")
        s, strong = register_user("carol2", "StrongPass1!")
        check("strong password accepted", s == 201, str(strong))
        s, _ = register_user("ALICE", "AlicePass123!")
        check("duplicate username rejected (case-variant)",
              s == 400, f"status={s}")
        s, _ = register_user(" alice ", "AlicePass123!")
        check("duplicate username rejected (whitespace-padded)",
              s == 400, f"status={s}")
        s, _ = register_user("bad name", "StrongPass1!")
        check("username with a space rejected", s == 400, f"status={s}")
        s, _ = register_user("ab", "StrongPass1!")
        check("username under 3 chars rejected", s == 400, f"status={s}")
        # Password change: wrong current, weak new, strong new.
        s, tok_body = login("carol2", "StrongPass1!")
        carol2 = tok_body.get("access_token", "")
        s, _ = req("POST", "/api/auth/change-password",
                   {"current_password": "WrongPass1!",
                    "new_password": "NewPass2@"}, token=carol2)
        check("password change with wrong current password rejected",
              s == 400, f"status={s}")
        s, _ = req("POST", "/api/auth/change-password",
                   {"current_password": "StrongPass1!",
                    "new_password": "weak"}, token=carol2)
        check("password change to a weak password rejected",
              s == 400, f"status={s}")
        s, _ = req("POST", "/api/auth/change-password",
                   {"current_password": "StrongPass1!",
                    "new_password": "NewPass2@"}, token=carol2)
        check("password change to a strong password works",
              s == 200, f"status={s}")
        s, _ = login("carol2", "NewPass2@")
        check("login works with the new password",
              s == 200 and "access_token" in _, str(_))

        # --- Username change (v2.5.0: no lock — freed names
        #     can be registered again and changed back to) ---
        s, _b = register_user("nahshal", "NahshalPass1!")
        check("register nahshal", s == 201, str(_b))
        s, _tok = login("nahshal", "NahshalPass1!")
        nahshal_token = _tok.get("access_token", "")
        s, _ = req("POST", "/api/auth/change-username",
                   {"new_username": "anm", "password": "WrongPass1!"},
                   token=nahshal_token)
        check("username change with wrong password rejected",
              s == 400, f"status={s}")
        s, renamed = req("POST", "/api/auth/change-username",
                         {"new_username": "anm",
                          "password": "NahshalPass1!"},
                         token=nahshal_token)
        check("username change nahshal -> anm works",
              s == 200 and renamed.get("username") == "anm"
              and renamed.get("access_token"), str(renamed))
        new_token = renamed.get("access_token", "")
        s, _ = login("anm", "NahshalPass1!")
        check("login works with the new username",
              s == 200 and "access_token" in _, str(_))
        s, _ = login("nahshal", "NahshalPass1!")
        check("login with the old username fails",
              s == 401, f"status={s}")
        s, avail = req("GET", "/api/auth/username-available?username=nahshal")
        check("freed username is available again",
              s == 200 and avail.get("available") is True, str(avail))
        s, _ = req("POST", "/api/auth/change-username",
                   {"new_username": "nahshal", "password": "NahshalPass1!"},
                   token=new_token)
        check("username can be changed back to the old name",
              s == 200 and _.get("username") == "nahshal", f"status={s} {_}")
        back_token = _.get("access_token", "")
        s, _ = login("nahshal", "NahshalPass1!")
        check("login works after changing back",
              s == 200 and "access_token" in _, str(_))
        s, _ = req("POST", "/api/auth/change-username",
                   {"new_username": "nahshal", "password": "NahshalPass1!"},
                   token=back_token)
        check("username change to the current name rejected",
              s == 400, f"status={s}")
        # A freed name can also be registered again by someone else.
        s, _b = register_user("freed1", "FreedPass1!")
        check("register freed1", s == 201, str(_b))
        s, _tok = login("freed1", "FreedPass1!")
        freed_token = _tok.get("access_token", "")
        s, _ = req("POST", "/api/auth/change-username",
                   {"new_username": "freed2", "password": "FreedPass1!"},
                   token=freed_token)
        check("username change freed1 -> freed2 works",
              s == 200 and _.get("username") == "freed2", f"status={s} {_}")
        s, _ = register_user("freed1", "FreedPass1!")
        check("freed username can be registered again",
              s == 201, f"status={s} {_}")
        s, _ = login("freed1", "FreedPass1!")
        check("login works on the re-registered freed name",
              s == 200 and "access_token" in _, str(_))
        s, _ = register_user("nahshal", "NahshalPass1!")
        check("a live username still cannot be registered twice",
              s == 400, f"status={s}")

        # --- Profile photo (v2.3.0) ---
        import base64 as _b64
        png_1x1 = _b64.b64decode(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8"
            "z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==")
        s, av = upload_avatar(back_token, png_1x1, "image/png")
        check("avatar upload works",
              s == 200 and av.get("size") == len(png_1x1),
              f"status={s} {av}")
        s, raw, _h = get_avatar_raw(back_token)
        check("avatar fetch returns the same bytes",
              s == 200 and raw == png_1x1, f"status={s} len={len(raw)}")
        s, _ = upload_avatar(back_token, b"not an image", "text/plain")
        check("avatar upload rejects a non-image", s == 400, f"status={s}")
        s, _ = upload_avatar(back_token,
                             b"\x89PNG" + b"x" * (2 * 1024 * 1024 + 1),
                             "image/png")
        check("avatar upload rejects a file over 2 MB",
              s == 400, f"status={s}")
        s, _, _ = get_avatar_raw(token)  # alice has no avatar
        check("avatar fetch with no photo set is 404",
              s == 404, f"status={s}")

        # --- No human check (v2.5.0: removed completely) ---
        s, _ = req("GET", "/api/auth/human-challenge")
        check("human-challenge endpoint is gone (404)",
              s == 404, f"status={s}")
        s, plain = req("POST", "/api/auth/register",
                       {"username": "plainuser",
                        "password": "StrongPass1!"})
        check("register works with no challenge at all",
              s == 201, f"status={s} {plain}")
        s, _ = req("POST", "/api/auth/register",
                   {"username": "oldclient", "password": "StrongPass1!",
                    "challenge_id": "deadbeef", "human_answer": "42"})
        check("stray challenge fields are ignored, register works",
              s == 201, f"status={s} {_}")
        s, tok = login("plainuser", "StrongPass1!")
        check("login works with no challenge at all",
              s == 200 and "access_token" in tok, f"status={s}")
        for _ in range(5):
            s, _ = login("plainuser", "wrongpass")
        check("failed logins return 401, not a human check",
              s == 401 and "human" not in str(_).lower(),
              f"status={s} {_}")
        s, tok = login("plainuser", "StrongPass1!")
        check("login still works after failures, no challenge",
              s == 200 and "access_token" in tok, f"status={s}")

        # --- Biometric unlock / WebAuthn passkeys (v3.0.0) ---
        s, _b = register_user("biometric", "BioPass123!")
        check("register biometric user", s == 201, f"status={s} {_b}")
        s, _tok = login("biometric", "BioPass123!")
        bio_token = _tok.get("access_token", "")
        s, _ = req("POST", "/api/auth/webauthn/register/options")
        check("passkey register options needs login",
              s == 401, f"status={s}")
        s, _ = req("POST", "/api/auth/webauthn/login/options",
                   {"username": "biometric"})
        check("passkey login options with no passkey is 404",
              s == 404, f"status={s}")
        s, opts = req("POST", "/api/auth/webauthn/register/options",
                      token=bio_token)
        check("passkey register options issued (challenge + rp + user)",
              s == 200 and opts.get("challenge")
              and opts.get("rp", {}).get("id") == "127.0.0.1"
              and opts.get("pubKeyCredParams"), str(opts)[:120])
        key = FakePasskey()
        s, verified = req("POST", "/api/auth/webauthn/register/verify",
                          key.registration_payload(opts["challenge"]),
                          token=bio_token)
        check("passkey registered (real attestation verified)",
              s == 200 and verified.get("credential_id")
              == _b64u(key.credential_id), f"status={s} {verified}")
        s, creds = req("GET", "/api/auth/webauthn/credentials",
                       token=bio_token)
        check("registered passkey is listed",
              s == 200 and len(creds) == 1
              and creds[0]["credential_id"] == _b64u(key.credential_id),
              str(creds))
        # Replaying the same registration response must fail: the
        # challenge is single-use.
        s, _ = req("POST", "/api/auth/webauthn/register/verify",
                   key.registration_payload(opts["challenge"]),
                   token=bio_token)
        check("replayed registration (same challenge) rejected",
              s == 400, f"status={s}")
        # Passkey login: options -> signed assertion -> JWT.
        s, lopts = req("POST", "/api/auth/webauthn/login/options",
                       {"username": "biometric"})
        check("passkey login options list the credential",
              s == 200 and lopts.get("challenge")
              and len(lopts.get("allowCredentials", [])) == 1
              and lopts["allowCredentials"][0]["id"]
              == _b64u(key.credential_id), str(lopts)[:120])
        s, _ = req("POST", "/api/auth/webauthn/login/verify",
                   key.authentication_payload(lopts["challenge"],
                                              sign=False))
        check("passkey login with a bad signature rejected",
              s == 401, f"status={s}")
        # The failed attempt consumed the challenge, so get a fresh one.
        s, lopts = req("POST", "/api/auth/webauthn/login/options",
                       {"username": "biometric"})
        s, bio_login = req("POST", "/api/auth/webauthn/login/verify",
                           key.authentication_payload(lopts["challenge"]))
        bio_jwt = bio_login.get("access_token", "") \
            if isinstance(bio_login, dict) else ""
        check("passkey login returns a JWT",
              s == 200 and bio_jwt.startswith("eyJ"),
              f"status={s} {bio_login}")
        s, me = req("GET", "/api/auth/me", token=bio_jwt)
        check("passkey JWT identifies the right user",
              s == 200 and me.get("username") == "biometric", str(me))
        # A used login challenge cannot be replayed either.
        s, _ = req("POST", "/api/auth/webauthn/login/verify",
                   key.authentication_payload(lopts["challenge"]))
        check("replayed passkey login (same challenge) rejected",
              s == 401, f"status={s}")
        # A credential id the server has never seen cannot log in.
        stranger = FakePasskey()
        s, sopts = req("POST", "/api/auth/webauthn/login/options",
                       {"username": "biometric"})
        s, _ = req("POST", "/api/auth/webauthn/login/verify",
                   stranger.authentication_payload(sopts["challenge"]))
        check("unknown passkey cannot log in",
              s == 401, f"status={s}")
        # Password login still works after passkey registration.
        s, _ = login("biometric", "BioPass123!")
        check("password login still works with a passkey registered",
              s == 200 and "access_token" in _, f"status={s}")
        # Audit log records the passkey login.
        s, audit_rows = req("GET", "/api/files/audit", token=bio_jwt)
        actions = [r["action"] for r in audit_rows] if s == 200 else []
        check("audit log records webauthn_register + webauthn_login",
              {"webauthn_register", "webauthn_login"} <= set(actions),
              str(actions))
        # Removing the passkey locks it out; password still works.
        s, _ = req("DELETE",
                   "/api/auth/webauthn/credentials/"
                   + _b64u(key.credential_id), token=bio_token)
        check("passkey removed", s == 200, f"status={s}")
        s, _ = req("POST", "/api/auth/webauthn/login/options",
                   {"username": "biometric"})
        check("passkey login options are 404 after removal",
              s == 404, f"status={s}")
        s, _ = login("biometric", "BioPass123!")
        check("password login still works after passkey removal",
              s == 200 and "access_token" in _, f"status={s}")
        # Passkey + 2FA together: the passkey replaces the password
        # step, the TOTP step is still required.
        s, _b = register_user("biotwo", "BioTwoPass1!")
        s, _tok = login("biotwo", "BioTwoPass1!")
        biotwo_token = _tok.get("access_token", "")
        s, opts = req("POST", "/api/auth/webauthn/register/options",
                      token=biotwo_token)
        key2 = FakePasskey()
        s, _ = req("POST", "/api/auth/webauthn/register/verify",
                   key2.registration_payload(opts["challenge"]),
                   token=biotwo_token)
        check("second user registers a passkey", s == 200,
              f"status={s}")
        s, setup = req("POST", "/api/auth/2fa/setup", token=biotwo_token)
        secret2fa = setup.get("secret", "")
        s, _ = req("POST", "/api/auth/2fa/enable",
                   {"code": pyotp.TOTP(secret2fa).now()},
                   token=biotwo_token)
        check("2FA enabled for the passkey user", s == 200,
              f"status={s}")
        s, lopts = req("POST", "/api/auth/webauthn/login/options",
                       {"username": "biotwo"})
        s, step1 = req("POST", "/api/auth/webauthn/login/verify",
                       key2.authentication_payload(lopts["challenge"]))
        check("passkey login with 2FA on asks for a second factor",
              s == 200 and step1.get("requires_2fa") is True
              and "access_token" not in step1, str(step1))
        s, step2 = req("POST", "/api/auth/login/2fa",
                       {"challenge_token": step1.get("challenge_token"),
                        "code": pyotp.TOTP(secret2fa).now()})
        check("TOTP code after passkey login returns a JWT",
              s == 200
              and step2.get("access_token", "").startswith("eyJ"),
              f"status={s}")

        # --- Appearance customization (v2.2.0) ---
        s, _ = req("GET", "/api/settings/appearance")
        check("appearance needs login", s == 401, f"status={s}")
        s, look = req("GET", "/api/settings/appearance", token=token)
        check("appearance defaults are the jet black + gold VAULT look",
              s == 200 and look.get("theme") == "dark"
              and look.get("accent") == "#c9a227"
              and look.get("app_name") == "VAULT"
              and look.get("welcome_message")
              == "Armored vault — your files, locked down."
              and look.get("density") == "comfortable", str(look))
        s, saved = req("PUT", "/api/settings/appearance",
                       {"theme": "light", "accent": "#22c55e",
                        "app_name": "My Vault",
                        "welcome_message": "My files, my rules.",
                        "density": "compact"}, token=token)
        check("appearance saved", s == 200
              and saved.get("theme") == "light"
              and saved.get("accent") == "#22c55e"
              and saved.get("app_name") == "My Vault", str(saved))
        s, look = req("GET", "/api/settings/appearance", token=token)
        check("appearance persists across requests",
              s == 200 and look.get("theme") == "light"
              and look.get("density") == "compact"
              and look.get("welcome_message") == "My files, my rules.",
              str(look))
        s, _ = req("PUT", "/api/settings/appearance",
                   {"theme": "neon"}, token=token)
        check("invalid theme rejected", s == 400, f"status={s} {_}")
        s, _ = req("PUT", "/api/settings/appearance",
                   {"accent": "not-a-colour"}, token=token)
        check("invalid accent rejected", s == 400, f"status={s} {_}")
        s, _ = req("PUT", "/api/settings/appearance",
                   {"app_name": ""}, token=token)
        check("empty app name rejected", s == 400, f"status={s} {_}")
        s, _ = req("PUT", "/api/settings/appearance",
                   {"theme": "dark", "accent": "#c9a227",
                    "app_name": "VAULT",
                    "welcome_message": "Armored vault — your files, "
                    "locked down.",
                    "density": "comfortable"}, token=token)
        check("appearance reset to defaults", s == 200
              and _.get("theme") == "dark", f"status={s} {_}")

        # --- Uploads: any type, unlimited count, upload-many ---
        mixed = [
            ("note.txt", b"hello text", "text/plain"),
            ("doc.pdf", b"%PDF-1.4 fake pdf bytes", "application/pdf"),
            ("photo.png", b"\x89PNG\r\n\x1a\n fake png",
             "image/png"),
            ("archive.zip", b"PK\x03\x04 fake zip", "application/zip"),
            ("weird.xyz123", b"unusual extension", "application/octet-stream"),
        ]
        s, many = multipart_upload_many(token, mixed, "FilePass123!")
        check("upload-many with mixed types — all accepted",
              s == 201 and many.get("uploaded") == 5
              and many.get("failed") == 0, f"status={s} {many}")
        s, files = req("GET", "/api/files", token=token)
        names = {f["filename"] for f in files} if s == 200 else set()
        check("mixed-type files are all listed",
              {"note.txt", "doc.pdf", "photo.png", "archive.zip",
               "weird.xyz123"} <= names, str(sorted(names)))
        batch = [(f"batch-{i:02d}.bin", f"batch file {i}".encode(),
                  "application/octet-stream") for i in range(12)]
        s, many = multipart_upload_many(token, batch, "FilePass123!")
        check("upload-many with 12 files — all accepted",
              s == 201 and many.get("uploaded") == 12, f"status={s} {many}")
        bad_batch = [
            ("good-one.txt", b"good file", "text/plain"),
            ("empty.txt", b"", "text/plain"),
            ("good-two.txt", b"another good file", "text/plain"),
        ]
        s, many = multipart_upload_many(token, bad_batch, "FilePass123!")
        by_name = {r["filename"]: r for r in many.get("results", [])}
        check("one bad file in a batch — good ones still succeed",
              s == 201 and many.get("uploaded") == 2
              and many.get("failed") == 1
              and by_name.get("good-one.txt", {}).get("status") == "ok"
              and by_name.get("good-two.txt", {}).get("status") == "ok"
              and by_name.get("empty.txt", {}).get("status") == "error",
              f"status={s} {many}")

        # --- Delete (all versions + shares go with the file) ---
        s, deleted = req("DELETE", f"/api/files/{fid}", token=token)
        check("secure delete", s == 200 and deleted.get("deleted") == fid,
              str(deleted))
        s, files = req("GET", "/api/files", token=token)
        check("deleted file is gone from the list",
              s == 200 and all(f["file_id"] != fid for f in files),
              str(files))

        # --- Hardening (v2.1.0) ------------------------------------
        # Security headers on the API and on the web frontend.
        _need = ["strict-transport-security", "x-content-type-options",
                 "x-frame-options", "referrer-policy",
                 "content-security-policy"]
        s, h, _ = raw_req("GET", "/api/health")
        check("security headers on API",
              s == 200 and all(k in h for k in _need),
              f"status={s} headers={sorted(h)}")
        s, h, html = raw_req("GET", "/")
        check("security headers on frontend",
              s == 200 and all(k in h for k in _need)
              and h.get("x-frame-options") == "DENY"
              and "frame-ancestors 'none'" in h.get(
                  "content-security-policy", ""),
              f"status={s}")
        # Client-side encryption is ON by default in the frontend.
        check("frontend encrypts in browser by default (React bundle)",
              b"clientEncrypt" in bundle
              and b"Encrypt in my browser first" in bundle,
              "checkbox missing from the bundle")

        # Upload limits (test server caps uploads at 1 MB).
        s, big = multipart_upload(token, b"x" * (2 * 1024 * 1024),
                                  "too-big.bin", "FilePass123!")
        check("oversized upload rejected (413)",
              s == 413, f"status={s} {big}")
        s, empty = multipart_upload(token, b"", "empty.txt",
                                    "FilePass123!")
        check("empty upload rejected (400)",
              s == 400, f"status={s} {empty}")

        # Rate limiting: hammer the login endpoint — after the
        # per-minute limit, the server must answer 429, not 401.
        _statuses = []
        for _ in range(130):
            _s, _b = req("POST", "/api/auth/login",
                         {"username": "alice", "password": "wrongpass"})
            _statuses.append(_s)
        check("auth rate limit returns 429",
              429 in _statuses, f"statuses={sorted(set(_statuses))}")

        # Rate limiting on share downloads (uses the revoked token:
        # the limiter runs before the handler, so 429 still applies).
        _statuses = []
        for _ in range(25):
            _s, _b = req("POST", f"/s/{share_token}/download",
                         {"password": "wrong-share-pass"})
            _statuses.append(_s)
        check("share download rate limit returns 429",
              429 in _statuses, f"statuses={sorted(set(_statuses))}")

        # Production refuses to start without a real JWT secret.
        _backend = os.path.join(os.path.dirname(__file__), "..", "backend")
        _prod_env = dict(os.environ)
        _prod_env["FILEVAULT_ENV"] = "production"
        _prod_env["FILEVAULT_STORAGE"] = os.path.join(tmp, "prod-storage")
        _prod_env.pop("FILEVAULT_JWT_SECRET", None)
        _p = subprocess.run(
            [py, "-c", "from app.main import app"],
            cwd=_backend, env=_prod_env,
            capture_output=True, text=True, timeout=30)
        check("production without JWT secret fails startup",
              _p.returncode != 0 and "FILEVAULT_JWT_SECRET" in _p.stderr,
              f"rc={_p.returncode} err={_p.stderr.strip()[-120:]}")
        _prod_env["FILEVAULT_JWT_SECRET"] = (
            "a" * 40)  # long random secret, production OK
        _p = subprocess.run(
            [py, "-c", "from app.main import app; print(app.version)"],
            cwd=_backend, env=_prod_env,
            capture_output=True, text=True, timeout=30)
        check("production with a long JWT secret starts",
              _p.returncode == 0 and "5.0.3" in _p.stdout,
              f"rc={_p.returncode} out={_p.stdout.strip()}")

        # Postgres engine path: DATABASE_URL=postgres:// resolves to
        # the psycopg driver without touching a real server. If
        # psycopg is not installed in this environment the check is
        # skipped (it is an optional dependency).
        _pg_env = dict(os.environ)
        _pg_env["FILEVAULT_DATABASE_URL"] = (
            "postgresql://user:pass@localhost:5432/fv")
        _pg_env["FILEVAULT_STORAGE"] = os.path.join(tmp, "pg-storage")
        _p = subprocess.run(
            [py, "-c",
             "from app.core.database import DATABASE_URL; "
             "print(DATABASE_URL)"],
            cwd=_backend, env=_pg_env,
            capture_output=True, text=True, timeout=30)
        if "No module named" in _p.stderr and "psycopg" in _p.stderr:
            print("SKIP  postgres engine check (psycopg not installed)")
        else:
            check("postgres DATABASE_URL uses psycopg driver",
                  _p.returncode == 0 and _p.stdout.strip().startswith(
                      "postgresql+psycopg://"),
                  f"rc={_p.returncode} out={_p.stdout.strip()} "
                  f"err={_p.stderr.strip()[-120:]}")

        # --- Firewall (v2.2.0, separate servers) ---
        # Server 2: auto-block after 5 failed logins, 3-second block.
        fw = start_server(8002, {
            "FILEVAULT_FIREWALL_FAILED_LOGIN_LIMIT": "5",
            "FILEVAULT_FIREWALL_RATE_LIMIT_HITS": "1000",
            "FILEVAULT_FIREWALL_BLOCK_SECONDS": "3",
            "FILEVAULT_FIREWALL_WINDOW_SECONDS": "600",
        })
        try:
            for _ in range(5):
                _s, _b = req_on(8002, "POST", "/api/auth/login",
                                {"username": "ghost",
                                 "password": "wrongpass"})
            _s, _b = req_on(8002, "GET", "/api/health")
            check("IP that fails login repeatedly gets blocked (403)",
                  _s == 403, f"status={_s} {_b}")
            time.sleep(4)
            _s, _b = req_on(8002, "GET", "/api/health")
            check("blocked IP is unblocked after the window",
                  _s == 200, f"status={_s} {_b}")
        finally:
            fw.terminate()
            fw.wait(timeout=10)
        # Server 3: manually blocked IP.
        blk = start_server(8003, {
            "FILEVAULT_BLOCKED_IPS": "127.0.0.1",
        })
        try:
            _s, _b = req_on(8003, "GET", "/api/health")
            check("manually blocked IP gets 403",
                  _s == 403, f"status={_s} {_b}")
        finally:
            blk.terminate()
            blk.wait(timeout=10)
        # Server 4: no human check after failed logins (v2.5.0).
        nh = start_server(8004, {
            "FILEVAULT_FIREWALL_FAILED_LOGIN_LIMIT": "1000",
            "FILEVAULT_FIREWALL_RATE_LIMIT_HITS": "1000",
        })
        try:
            _base4 = "http://127.0.0.1:8004"
            _s, _b = register_user("nohuman", "StrongPass1!",
                                   base=_base4)
            check("no-human server: register works", _s == 201,
                  f"status={_s} {_b}")
            for _ in range(3):
                _s, _b = req_on(8004, "POST", "/api/auth/login",
                                {"username": "nohuman",
                                 "password": "wrongpass"})
            check("failed logins are 401, never a human check",
                  _s == 401 and "human" not in str(_b).lower(),
                  f"status={_s} {_b}")
            _s, _b = req_on(8004, "POST", "/api/auth/login",
                            {"username": "nohuman",
                             "password": "StrongPass1!"})
            check("login works after failures with no challenge",
                  _s == 200 and "access_token" in _b,
                  f"status={_s} {str(_b)[:80]}")
        finally:
            nh.terminate()
            nh.wait(timeout=10)
    finally:
        proc.terminate()
        proc.wait(timeout=10)

    # --- v3.0.0 — R2 storage (fake S3 server stands in for R2) ---
    fake_s3 = start_fake_s3(18001)
    try:
        r2 = start_server(8005, {
            "FILEVAULT_R2_ENDPOINT": "http://127.0.0.1:18001",
            "FILEVAULT_R2_BUCKET": "test-bucket",
            "FILEVAULT_R2_ACCESS_KEY_ID": "testkey",
            "FILEVAULT_R2_SECRET_ACCESS_KEY": "testsecret",
            "FILEVAULT_FIREWALL_FAILED_LOGIN_LIMIT": "1000",
            "FILEVAULT_FIREWALL_RATE_LIMIT_HITS": "1000",
        })
        try:
            _s, _h = req_on(8005, "GET", "/api/health")
            check("R2 server reports blob_storage: r2",
                  _s == 200 and _h.get("blob_storage") == "r2",
                  f"status={_s} {_h}")
            _s, _b = register_user("r2user", "R2Pass123!",
                                   base="http://127.0.0.1:8005")
            check("R2 server: register works", _s == 201,
                  f"status={_s} {_b}")
            _s, _tok = req_on(8005, "POST", "/api/auth/login",
                              {"username": "r2user",
                               "password": "R2Pass123!"})
            r2_token = _tok.get("access_token", "")
            _s, up = multipart_upload_on(
                8005, r2_token, b"file that lives in R2",
                "r2-note.txt", "R2FilePass1!")
            r2_fid = up.get("file_id", "") if isinstance(up, dict) else ""
            check("R2 server: upload accepted",
                  _s == 201 and bool(r2_fid), f"status={_s} {up}")
            check("R2 upload went to the object store (PUT recorded)",
                  len(FakeS3Handler.puts) >= 1
                  and any(k.endswith(".enc")
                          for k in FakeS3Handler.puts),
                  f"puts={FakeS3Handler.puts}")
            _local_files = os.listdir(
                os.path.join(r2._fv_storage, "files"))
            check("R2 upload did NOT land on local disk",
                  _local_files == [], f"local files={_local_files}")
            _s, dl, _ = download_on(8005, r2_token, r2_fid,
                                    "R2FilePass1!")
            check("R2 download returns the file (served from R2)",
                  _s == 200 and dl == b"file that lives in R2",
                  f"status={_s} {len(dl)} bytes")
            # Migration fallback: a blob left on local disk before
            # R2 was switched on must stay readable. Plant one
            # directly (encrypted blob + DB rows) and download it.
            from app.core.crypto import encrypt_file_bytes as _enc
            _legacy = _enc(b"legacy file, still on disk",
                           "LegacyPass1!")
            open(os.path.join(r2._fv_storage, "files",
                              "legacy01_v1.enc"), "wb").write(_legacy)
            import sqlite3 as _sqlite3
            _con = _sqlite3.connect(
                os.path.join(r2._fv_storage, "filevault.db"))
            _con.execute(
                "INSERT INTO files (file_id, owner, filename, size, "
                "content_type, label, category, notes, "
                "client_encrypted, current_version, created_at) "
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                ("legacy01", "r2user", "legacy-note.txt",
                 len(b"legacy file, still on disk"), "text/plain",
                 "", "", "", 0, 1, "2026-12-07T00:00:00+00:00"))
            _con.execute(
                "INSERT INTO file_versions (file_id, version, "
                "blob_name, size, created_at) VALUES (?, ?, ?, ?, ?)",
                ("legacy01", 1, "legacy01_v1.enc",
                 len(b"legacy file, still on disk"),
                 "2026-12-07T00:00:00+00:00"))
            _con.commit()
            _con.close()
            _s, dl, _ = download_on(8005, r2_token, "legacy01",
                                    "LegacyPass1!")
            check("local blob stays readable after R2 is on "
                  "(migration fallback)",
                  _s == 200 and dl == b"legacy file, still on disk",
                  f"status={_s} {len(dl)} bytes")
        finally:
            r2.terminate()
            r2.wait(timeout=10)
    finally:
        fake_s3.shutdown()

    # Blobstore backend selection (no server needed — plain import):
    # unset vars -> local, all four set -> r2.
    _backend = os.path.join(os.path.dirname(__file__), "..", "backend")
    _clean_env = {k: v for k, v in os.environ.items()
                  if not k.startswith("FILEVAULT_R2_")}
    _p = subprocess.run(
        [py, "-c", "from app.core.blobstore import backend_name; "
                   "print(backend_name())"],
        cwd=_backend, env=_clean_env,
        capture_output=True, text=True, timeout=30)
    check("blobstore falls back to local disk when R2 vars unset",
          _p.returncode == 0 and _p.stdout.strip() == "local",
          f"rc={_p.returncode} out={_p.stdout.strip()}")
    _r2_env = dict(_clean_env)
    _r2_env.update({
        "FILEVAULT_R2_ENDPOINT": "http://127.0.0.1:18001",
        "FILEVAULT_R2_BUCKET": "test-bucket",
        "FILEVAULT_R2_ACCESS_KEY_ID": "testkey",
        "FILEVAULT_R2_SECRET_ACCESS_KEY": "testsecret",
    })
    _p = subprocess.run(
        [py, "-c", "from app.core.blobstore import backend_name; "
                   "print(backend_name())"],
        cwd=_backend, env=_r2_env,
        capture_output=True, text=True, timeout=30)
    check("blobstore selects R2 when all four R2 vars are set",
          _p.returncode == 0 and _p.stdout.strip() == "r2",
          f"rc={_p.returncode} out={_p.stdout.strip()}")

    # --- v2.3.1 — SQL schema + shell scripts (file checks) ---
    _root = os.path.join(os.path.dirname(__file__), "..")
    _schema = os.path.join(_root, "backend", "sql", "schema.sql")
    _schema_text = open(_schema, encoding="utf-8").read() if os.path.exists(_schema) else ""
    _tables = {"users", "files", "file_versions", "share_links",
               "audit_log", "appearance_settings", "user_avatars",
               "webauthn_credentials", "file_pins"}
    check("schema.sql exists with all 9 tables",
          all(f"CREATE TABLE IF NOT EXISTS {name}" in _schema_text
              for name in _tables),
          f"found={sorted(n for n in _tables if n in _schema_text)}")
    try:
        import sqlite3
        _con = sqlite3.connect(":memory:")
        _con.executescript(_schema_text)
        _db_tables = {r[0] for r in _con.execute(
            "SELECT name FROM sqlite_master WHERE type='table'")}
        _cols = {r[0] for r in _con.execute(
            "SELECT name FROM pragma_table_info('users')")}
        check("schema.sql creates the same 9 tables in SQLite",
              _db_tables == _tables,
              f"tables={sorted(_db_tables)}")
        check("schema.sql users table has the v2.3.0 columns",
              {"username", "password_hash", "totp_secret",
               "totp_enabled", "backup_codes"} <= _cols,
              f"cols={sorted(_cols)}")
        _con.close()
    except Exception as e:  # noqa: BLE001 - report as a failed check
        check("schema.sql creates the same 9 tables in SQLite",
              False, str(e))
        check("schema.sql users table has the v2.3.0 columns",
              False, str(e))
    for _script in ("scripts/start.sh", "scripts/test.sh"):
        _path = os.path.join(_root, _script)
        _ok = os.path.isfile(_path) and os.access(_path, os.X_OK)
        _syntax = subprocess.run(
            ["bash", "-n", _path], capture_output=True,
            text=True, timeout=30)
        check(f"{_script} exists, executable, syntax OK",
              _ok and _syntax.returncode == 0,
              f"executable={_ok} rc={_syntax.returncode}")

    # --- v2.4.0 — gold armor alignment (file checks) ---
    _css_text = open(os.path.join(_root, "frontend", "styles",
                                  "app.css"), encoding="utf-8").read()
    check("armor CSS: one spacing scale, one control height, gold top rule",
          all(x in _css_text for x in (
              "--s1: 8px", "--control-h: 48px",
              "border-top: 3px solid var(--gold)",
              "padding-left: 0.18em")),
          "spacing/alignment tokens present")
    _html_text = open(os.path.join(_root, "frontend", "index.html"),
                      encoding="utf-8").read()
    _bundle_text = open(os.path.join(_root, "frontend", "dist",
                                    "bundle.js"), encoding="utf-8",
                        errors="ignore").read()
    check("VAULT centered caps + shield on login and in top bar "
          "(in the React bundle)",
          _bundle_text.count("shield-mark") >= 2
          and "appTitle" in _bundle_text
          and "dashTitle" in _bundle_text,
          "shield + VAULT present")
    check("frontend shell is a React root (no static markup)",
          '<div id="root">' in _html_text
          and "/dist/bundle.js" in _html_text,
          "shell must mount the React bundle")
    # --- v3.1.0 — All files sort control ---
    _dash_text = open(os.path.join(_root, "frontend", "src",
                                  "Dashboard.jsx"), encoding="utf-8").read()
    _files_text = open(os.path.join(_root, "frontend", "src",
                                   "files.jsx"), encoding="utf-8").read()
    _app_text = open(os.path.join(_root, "frontend", "src",
                                 "App.jsx"), encoding="utf-8").read()
    check("All files sort control (v3.1.0)",
          'id="sortSelect"' in _dash_text
          and all('value="%s"' % _v in _dash_text
                  for _v in ("newest", "oldest", "name", "name-desc",
                             "largest", "smallest"))
          and "sorted.map" in _dash_text
          and "sortSelect" in _bundle_text,
          "sort select with 6 orders, list renders sorted")
    # --- v3.2.0 — search also matches label, category and notes ---
    check("Search matches name, label, category and notes (v3.2.0)",
          'id="search"' in _dash_text
          and "f.label" in _dash_text
          and "f.category" in _dash_text
          and "f.notes" in _dash_text
          and 'id="matchCount"' in _dash_text
          and "No files match" in _dash_text
          and "matchCount" in _bundle_text
          and "Search by name, label, category or notes" in _bundle_text,
          "search covers 4 fields, shows match count and no-match line")

    # --- v3.3.0 — category filter in All files ---
    check("Category filter in All files (v3.3.0)",
          'id="categorySelect"' in _dash_text
          and "All categories" in _dash_text
          and "categories" in _dash_text
          and "byCategory" in _dash_text
          and "categorySelect" in _bundle_text
          and "All categories" in _bundle_text,
          "category dropdown lists distinct categories and filters the list")

    # --- v4.0.0 — 3D cinematic redesign ---
    check("Cinematic 3D scene in the bundle (Three.js vault door, "
          "WebGL canvas, hero/ambient modes, graceful fallback)",
          "cinema-canvas" in _bundle_text
          and "cinemaCanvas" in _bundle_text
          and "webgl" in _bundle_text
          and "hero" in _bundle_text
          and "ambient" in _bundle_text,
          "cinema scene missing from the bundle")
    check("Cinematic CSS: glass panels, vignette, gold shimmer "
          "(backdrop-filter, cinema canvas layer)",
          "backdrop-filter" in _css_text
          and "cinema-canvas" in _css_text
          and "goldShimmer" in _css_text
          and "riseIn" in _css_text,
          "cinematic CSS missing")
    check("Cinematic scene wired into the app (hero behind auth, "
          "ambient behind dashboard)",
          "CinemaCanvas" in _app_text
          and 'mode={view === "dashboard" ? "ambient" : "hero"}' in _app_text,
          "CinemaCanvas not mounted in App.jsx")

    # --- v4.1.0 — 3D scene reframed + Telegram/Instagram polish ---
    check("Cinematic scene reframed (soft round bokeh dust, door "
          "away from content, lower exposure)",
          "createRadialGradient" in _bundle_text
          and "CanvasTexture" in _bundle_text
          and "doorX:5.8" in _bundle_text
          and "doorY:2.4" in _bundle_text
          and "toneMappingExposure=.95" in _bundle_text
          and "clock.reset" in _bundle_text
          and "clock.start" not in _bundle_text,
          "v4.1.0 scene framing missing from the bundle")
    check("Telegram + Instagram design layer (gradient accents, "
          "story-ring thumbs, toggle switch, pill buttons)",
          "ig-grad" in _css_text
          and "filethumb" in _css_text
          and "input.check:checked" in _css_text
          and "--tg-blue" in _css_text
          and "filethumb" in _bundle_text,
          "v4.1.0 Telegram/Instagram CSS missing")

    # --- v4.2.0 — bulk delete in All files ---
    check("Bulk delete in All files (v4.2.0)",
          'id="selectAll"' in _dash_text
          and "toggleSelectAll" in _dash_text
          and "deleteSelected" in _dash_text
          and 'id="deleteSelectedBtn"' in _dash_text
          and "Delete selected" in _dash_text
          and "Clear selection" in _dash_text
          and "selectable" in _dash_text
          and "rowcheck" in _files_text
          and "selectAll" in _bundle_text
          and "Delete selected" in _bundle_text,
          "select-all + delete-selected flow missing from All files")

    # --- v4.3.0 — edit file details ---
    check("Edit file details (v4.3.0)",
          "editLabel" in _files_text
          and "editCategory" in _files_text
          and "editNotes" in _files_text
          and "Edit details" in _files_text
          and "Save details" in _files_text
          and "doSaveDetails" in _files_text
          and '"PATCH"' in _files_text
          and "Edit details" in _bundle_text
          and "Save details" in _bundle_text,
          "edit-details flow missing from All files")

    # --- v4.4.0 — download selected as one ZIP ---
    check("Download selected as ZIP (v4.4.0)",
          'id="downloadSelectedBtn"' in _dash_text
          and "downloadSelected" in _dash_text
          and "Download selected (.zip)" in _dash_text
          and "/api/files/download-zip" in _dash_text
          and "X-Zip-Skipped" in _dash_text
          and "downloadSelectedBtn" in _bundle_text
          and "Download selected (.zip)" in _bundle_text,
          "zip button in bulk row, posts file_ids + password, names skipped files")

    # --- v4.5.0 — make a copy ---
    check("Make a copy (v4.5.0)",
          "doDuplicate" in _files_text
          and "Make a copy" in _files_text
          and "/duplicate" in _files_text
          and "Make a copy" in _bundle_text,
          "make-a-copy button missing from All files")

    # --- v4.6.0 — export file list as CSV ---
    check("Export list as CSV (v4.6.0)",
          'id="exportCsvBtn"' in _dash_text
          and "exportCsv" in _dash_text
          and "Export list (.csv)" in _dash_text
          and "/api/files/export.csv" in _dash_text
          and "vault-files.csv" in _dash_text
          and "Export list (.csv)" in _bundle_text,
          "export-csv button missing from All files")

    # --- v4.7.0 — rename a file ---
    check("Rename a file (v4.7.0)",
          "editFilename" in _files_text
          and "Filename" in _files_text
          and "filename: editFilename" in _files_text
          and "Filename" in _bundle_text,
          "rename field missing from Edit details")

    # --- v4.8.0 — pin a file ---
    check("Pin a file (v4.8.0)",
          "doPin" in _files_text
          and "/pin" in _files_text
          and "Unpin" in _files_text
          and "a.pinned" in _dash_text
          and "Unpin" in _bundle_text,
          "pin button / pinned-first sort missing")

    # --- v4.9.0 — pin/unpin selected ---
    check("Pin/unpin selected (v4.9.0)",
          'id="pinSelectedBtn"' in _dash_text
          and 'id="unpinSelectedBtn"' in _dash_text
          and "pinSelected" in _dash_text
          and "Pin selected" in _dash_text
          and "Unpin selected" in _dash_text
          and "/api/files/pin-many" in _dash_text
          and "Pin selected" in _bundle_text
          and "Unpin selected" in _bundle_text,
          "bulk pin/unpin buttons missing from All files")

    # --- v4.10.0 — set category for selected ---
    check("Set category for selected (v4.10.0)",
          'id="setCategorySelectedBtn"' in _dash_text
          and "setCategorySelected" in _dash_text
          and "Set category" in _dash_text
          and "/api/files/category-many" in _dash_text
          and "Set category" in _bundle_text,
          "set-category button missing from All files")

    # --- v4.11.0 — make copies of selected ---
    check("Make copies of selected (v4.11.0)",
          'id="duplicateSelectedBtn"' in _dash_text
          and "duplicateSelected" in _dash_text
          and "Make copies" in _dash_text
          and "/api/files/duplicate-many" in _dash_text
          and "Make copies" in _bundle_text,
          "make-copies button missing from All files")

    check("Export activity as CSV (v5.0.1)",
          'id="exportAuditCsvBtn"' in _dash_text
          and "exportAuditCsv" in _dash_text
          and "Export activity (.csv)" in _dash_text
          and "/api/files/audit.csv" in _dash_text
          and "Export activity (.csv)" in _bundle_text,
          "export-activity button missing from Activity view")

    check("Vault insights (v5.0.3)",
          'id="vaultInsights"' in _dash_text
          and "Vault insights" in _dash_text
          and "/api/files/insights" in _dash_text
          and "Vault insights" in _bundle_text,
          "vault insights section missing from Home")

    check("Set label for selected (v5.0.2)",
          'id="setLabelSelectedBtn"' in _dash_text
          and "setLabelSelected" in _dash_text
          and "Set label" in _dash_text
          and "/api/files/label-many" in _dash_text
          and "Set label" in _bundle_text,
          "set-label button missing from selection toolbar")

    # --- v5.0.0 — major redesign ---
    _settings_text = open(os.path.join(_root, "frontend", "src",
                                       "settings.jsx"),
                          encoding="utf-8").read()
    check("v5 redesign: landing, app shell, selection toolbar, "
          "detail drawer, toasts/dialogs, no browser prompt/confirm",
          "Everything inside" in _app_text
          and "FEATURES" in _app_text
          and "selectionbar" in _dash_text
          and "bottomnav" in _dash_text
          and "panel-shared" in _dash_text
          and "panel-activity" in _dash_text
          and "FileDetail" in _files_text
          and "panel-about" in _bundle_text
          and "selectionbar" in _css_text
          and "drawer" in _css_text
          and all("window.prompt" not in x and "window.confirm" not in x
                  and "window.alert" not in x
                  for x in (_app_text, _dash_text, _files_text,
                            _settings_text)),
          "v5 shell/landing/dialog pieces missing")

    # --- v2.5.0 — human check fully removed; accounts in the DB ---
    _human_files = {
        "backend/app/routes/auth.py": "auth routes",
        "backend/app/core/config.py": "config",
        "backend/app/main.py": "main docstring",
        "frontend/src/App.jsx": "React app",
        "frontend/src/Dashboard.jsx": "React dashboard",
        "frontend/src/files.jsx": "React files",
        "frontend/src/settings.jsx": "React settings",
        "frontend/src/webauthn.js": "React passkeys",
        "frontend/src/index.jsx": "React entry",
        "frontend/index.html": "frontend HTML",
        "frontend/styles/app.css": "frontend CSS",
        "README.md": "README",
        ".env.example": "env example",
        "DEPLOYMENT.md": "deployment guide",
    }
    # Banned markers: the endpoint, module, fields, UI ids and
    # honeypot — prose saying the check was *removed* is fine.
    _banned = ("human-challenge", "humancheck", "human_answer",
               "challenge_id", "honeypot", "HUMAN_CHECK",
               "fetchHumanChallenge", "humanBox", "humanbox",
               "regHuman", "loginHuman")
    _human_left = []
    for _rel, _label in _human_files.items():
        _p = os.path.join(_root, _rel)
        if os.path.exists(_p):
            _text = open(_p, encoding="utf-8",
                         errors="ignore").read()
            _hit = [m for m in _banned if m in _text]
            if _hit:
                _human_left.append(f"{_label}: {_hit}")
    check("no human-check code left in code, frontend or docs",
          not _human_left and not os.path.exists(
              os.path.join(_root, "backend", "app", "core",
                           "humancheck.py")),
          f"left in: {_human_left}")
    _db_path = os.path.join(tmp, "storage", "filevault.db")
    try:
        import sqlite3
        _con = sqlite3.connect(_db_path)
        _db_users = {r[0] for r in _con.execute(
            "SELECT username FROM users")}
        _con.close()
        check("accounts are stored in the database (alice in users)",
              "alice" in _db_users, f"users={sorted(_db_users)}")
    except Exception as e:  # noqa: BLE001 - report as a failed check
        check("accounts are stored in the database (alice in users)",
              False, str(e))
    check("no JSON account file exists (no users.json)",
          not os.path.exists(os.path.join(tmp, "storage", "users.json")))

    failed = [r for r in RESULTS if not r[1]]
    print(f"\n{len(RESULTS) - len(failed)}/{len(RESULTS)} checks passed.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
