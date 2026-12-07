"""VAULT v2.6.0 end-to-end tests — runs the real API over HTTP.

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
        check("health v2.6.0", s == 200 and body.get("version") == "2.6.0",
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

        # --- Website frontend (v2.3.0: minimal multi-page design) ---
        s, html = req("GET", "/")
        check("frontend served", s == 200 and b"VAULT" in html,
              f"status={s}")
        check("VAULT armor look: VAULT in caps, shield mark, gold accent",
              b'id="appTitle">VAULT<' in html
              and b'class="shield-mark"' in html
              and b"#c9a227" in html, f"status={s}")
        s, _css = req("GET", "/styles/app.css")
        check("gold armor CSS: jet black + gold, no blue default accent",
              s == 200 and b"#c9a227" in _css
              and b"#5b8cff" not in _css
              and b"--control-h: 48px" in _css, f"status={s}")

        check("frontend is multi-page: login / register / 2FA / "
              "dashboard views, menu, numbered panels",
              all(x in html for x in (
                  b'id="view-login"', b'id="view-register"',
                  b'id="view-twofa"', b'id="view-dashboard"',
                  b'id="menuBtn"', b'id="menuDrop"',
                  b'id="panel-upload"', b'id="panel-recent"',
                  b'id="panel-all"', b'id="panel-settings"',
                  b"01 / Upload", b"02 / Recently added",
                  b"03 / All files", b"04 / Settings")),
              "some view/panel/menu id missing")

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
              _p.returncode == 0 and "2.6.0" in _p.stdout,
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

    # --- v2.3.1 — SQL schema + shell scripts (file checks) ---
    _root = os.path.join(os.path.dirname(__file__), "..")
    _schema = os.path.join(_root, "backend", "sql", "schema.sql")
    _schema_text = open(_schema, encoding="utf-8").read() if os.path.exists(_schema) else ""
    _tables = {"users", "files", "file_versions", "share_links",
               "audit_log", "appearance_settings", "user_avatars"}
    check("schema.sql exists with all 7 tables",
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
        check("schema.sql creates the same 7 tables in SQLite",
              _db_tables == _tables,
              f"tables={sorted(_db_tables)}")
        check("schema.sql users table has the v2.3.0 columns",
              {"username", "password_hash", "totp_secret",
               "totp_enabled", "backup_codes"} <= _cols,
              f"cols={sorted(_cols)}")
        _con.close()
    except Exception as e:  # noqa: BLE001 - report as a failed check
        check("schema.sql creates the same 7 tables in SQLite",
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
    check("VAULT centered caps + shield on login and in top bar",
          _html_text.count('class="shield-mark') >= 2
          and 'id="appTitle">VAULT<' in _html_text
          and 'id="dashTitle">VAULT<' in _html_text,
          "shield + VAULT present")

    # --- v2.5.0 — human check fully removed; accounts in the DB ---
    _human_files = {
        "backend/app/routes/auth.py": "auth routes",
        "backend/app/core/config.py": "config",
        "backend/app/main.py": "main docstring",
        "frontend/app.js": "frontend JS",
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
