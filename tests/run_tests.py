"""FileVault Day 1 end-to-end test — runs the real API over HTTP.

Starts uvicorn on 127.0.0.1:8001 with a throwaway storage dir, then:
  1. health check
  2. register + login (JWT), duplicate register rejected, bad login rejected
  3. unauthenticated file list rejected (401)
  4. upload a test file, list it, get its metadata
  5. download with the right password -> bytes match the original
  6. download with the wrong password -> 400 (GCM tag fails)
  7. another user cannot see / download the first user's file (404)
  8. secure delete, then list is empty and audit log has the actions
  9. frontend index + manifest are served

Run:  python3 tests/run_tests.py
Exit code 0 = all checks passed.
"""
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
            except json.JSONDecodeError:
                return resp.status, raw
    except urllib.error.HTTPError as e:
        raw = e.read()
        try:
            return e.code, json.loads(raw)
        except json.JSONDecodeError:
            return e.code, raw


def multipart_upload(token, content, filename, password):
    import uuid
    boundary = "----fvtest" + uuid.uuid4().hex
    parts = []
    for name, value in [("password", password), ("label", "test"),
                        ("category", "Test"), ("notes", "day 1")]:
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
    with urllib.request.urlopen(r, timeout=10) as resp:
        return resp.status, json.loads(resp.read())


def main():
    tmp = tempfile.mkdtemp(prefix="fv-test-")
    env = dict(os.environ)
    env["FILEVAULT_STORAGE"] = os.path.join(tmp, "storage")
    env["FILEVAULT_JWT_SECRET"] = "test-secret-for-day1-only"
    backend = os.path.join(os.path.dirname(__file__), "..", "backend")
    venv_py = "/tmp/fv-venv/bin/python"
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
        check("health", s == 200 and body.get("version") == "1.1.0", str(body))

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
        s, login = req("POST", "/api/auth/login",
                       {"username": "alice", "password": "AlicePass123!"})
        token = login.get("access_token", "") if isinstance(login, dict) else ""
        check("login returns JWT", s == 200 and token.startswith("eyJ"), f"status={s}")
        s, me = req("GET", "/api/auth/me", token=token)
        check("GET /me", s == 200 and me.get("username") == "alice", str(me))

        s, up = multipart_upload(token, ORIGINAL, "secret-note.txt", "FilePass123!")
        fid = up.get("file_id", "") if isinstance(up, dict) else ""
        check("upload encrypted file", s == 201 and bool(fid), str(up))
        s, files = req("GET", "/api/files", token=token)
        check("list shows 1 file", s == 200 and len(files) == 1
              and files[0]["filename"] == "secret-note.txt", str(files))
        s, meta = req("GET", f"/api/files/{fid}", token=token)
        check("get metadata", s == 200 and meta.get("size") == len(ORIGINAL), str(meta))

        # Download via raw POST (binary response)
        dl_req = urllib.request.Request(
            BASE + f"/api/files/{fid}/download",
            data=json.dumps({"password": "FilePass123!"}).encode(),
            headers={"Content-Type": "application/json",
                     "Authorization": f"Bearer {token}"}, method="POST")
        with urllib.request.urlopen(dl_req, timeout=10) as resp:
            downloaded = resp.read()
        check("download round-trip matches original",
              downloaded == ORIGINAL, f"{len(downloaded)} bytes")
        s, _ = req("POST", f"/api/files/{fid}/download",
                   {"password": "WrongPass123!"}, token=token)
        check("wrong file password rejected", s == 400, f"status={s}")

        s, reg2 = req("POST", "/api/auth/register",
                      {"username": "bob", "password": "BobPass123!"})
        s, login2 = req("POST", "/api/auth/login",
                        {"username": "bob", "password": "BobPass123!"})
        bob = login2.get("access_token", "")
        s, _ = req("GET", f"/api/files/{fid}", token=bob)
        check("other user cannot see file", s == 404, f"status={s}")
        s, _ = req("POST", f"/api/files/{fid}/download",
                   {"password": "FilePass123!"}, token=bob)
        check("other user cannot download file", s == 404, f"status={s}")

        s, deleted = req("DELETE", f"/api/files/{fid}", token=token)
        check("secure delete", s == 200 and deleted.get("deleted") == fid, str(deleted))
        s, files = req("GET", "/api/files", token=token)
        check("list empty after delete", s == 200 and files == [], str(files))

        audit_path = os.path.join(tmp, "storage", "audit", "audit.jsonl")
        audit_lines = open(audit_path).read().strip().splitlines() if os.path.exists(audit_path) else []
        actions = [json.loads(l)["action"] for l in audit_lines]
        check("audit log recorded actions",
              {"register", "login", "upload", "download", "delete"} <= set(actions),
              str(actions))

        s, html = req("GET", "/")
        check("frontend served", s == 200 and b"FileVault" in html, f"status={s}")
        s, _ = req("GET", "/manifest.webmanifest")
        check("PWA manifest served", s == 200, f"status={s}")
    finally:
        proc.terminate()
        proc.wait(timeout=10)

    failed = [r for r in RESULTS if not r[1]]
    print(f"\n{len(RESULTS) - len(failed)}/{len(RESULTS)} checks passed.")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
