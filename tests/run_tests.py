"""FileVault v2.1.0 end-to-end tests — runs the real API over HTTP.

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
  8. Website: frontend served
  9. Hardening (v2.1.0): security headers, rate limits on auth and
     share downloads, upload size/empty checks, client-side
     encryption on by default in the frontend, production JWT
     secret validation, Postgres engine path

Run:  python3 tests/run_tests.py
Exit code 0 = all checks passed.
"""
import asyncio
import json
import os
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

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


def login(username, password):
    s, body = req("POST", "/api/auth/login",
                  {"username": username, "password": password})
    return s, body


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
    env["FILEVAULT_RATE_LIMIT_AUTH_PER_MINUTE"] = "30"
    env["FILEVAULT_RATE_LIMIT_SHARE_PER_MINUTE"] = "20"
    env["FILEVAULT_MAX_UPLOAD_MB"] = "1"
    backend = os.path.join(os.path.dirname(__file__), "..", "backend")
    venv_py = "/tmp/fv2-venv/bin/python"
    py = venv_py if os.path.exists(venv_py) else sys.executable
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
        check("health v2.1.0", s == 200 and body.get("version") == "2.1.0",
              str(body))

        s, _ = req("GET", "/api/files")
        check("unauthenticated list rejected", s == 401, f"status={s}")

        s, reg = req("POST", "/api/auth/register",
                     {"username": "alice", "password": "AlicePass123!"})
        check("register alice", s == 201, str(reg))
        s, _ = req("POST", "/api/auth/register",
                   {"username": "alice", "password": "AlicePass123!"})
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

        s, _ = req("POST", "/api/auth/register",
                   {"username": "bob", "password": "BobPass123!"})
        s, login2_body = login("bob", "BobPass123!")
        bob = login2_body.get("access_token", "")
        s, _ = req("GET", f"/api/files/{fid}", token=bob)
        check("other user cannot see file", s == 404, f"status={s}")
        s, _, _ = download(bob, fid, "FilePass123!")
        check("other user cannot download file", s == 404, f"status={s}")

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

        # --- Website frontend ---
        s, html = req("GET", "/")
        check("frontend served", s == 200 and b"FileVault" in html,
              f"status={s}")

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
        s, step1 = login("alice", "AlicePass123!")
        check("login with 2FA on asks for a second factor",
              s == 200 and step1.get("requires_2fa") is True
              and "access_token" not in step1, str(step1))
        s, _ = req("POST", "/api/auth/login/2fa",
                   {"username": "alice", "code": "000000"})
        check("2FA login with a wrong code rejected", s == 401,
              f"status={s}")
        s, step2 = req("POST", "/api/auth/login/2fa",
                       {"username": "alice",
                        "code": pyotp.TOTP(secret).now()})
        token2 = step2.get("access_token", "") if isinstance(step2, dict) else ""
        check("2FA login with the right code returns a JWT",
              s == 200 and token2.startswith("eyJ"), f"status={s}")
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
        s, step4 = login("alice", "AlicePass123!")
        check("login works normally again after disabling 2FA",
              s == 200 and "access_token" in step4, str(step4))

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
        check("frontend encrypts in browser by default",
              b'id="clientEncrypt"' in html
              and b"clientEncrypt\" type=\"checkbox\" class=\"check\" checked"
              in html,
              "checkbox present and checked")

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
        for _ in range(30):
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
              _p.returncode == 0 and "2.1.0" in _p.stdout,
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
    finally:
        proc.terminate()
        proc.wait(timeout=10)

    failed = [r for r in RESULTS if not r[1]]
    print(f"\n{len(RESULTS) - len(failed)}/{len(RESULTS)} checks passed.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
