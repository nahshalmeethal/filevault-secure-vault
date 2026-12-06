# 🔐 FileVault — Secure File Vault System

> A secure file vault with FastAPI backend, AES-256-GCM encryption, JWT login, TOTP two-factor auth, password-protected share links, file versioning and live sync — a website, nothing to install

**Version: v2.1.0** · MIT License

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-green)](https://fastapi.tiangolo.com)
[![Version](https://img.shields.io/badge/Version-v2.1.0-brightgreen)](README.md)

---

## 📋 Table of Contents

- [About The Project](#about-the-project)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Security Design](#security-design)
- [Installation Guide](#installation-guide)
- [How It Works](#how-it-works)
- [Usage Guide](#usage-guide)
- [API Documentation](#api-documentation)
- [Deployment](#-deployment)
- [Security](#-security)
- [Project Structure](#project-structure)
- [Changelog](#changelog)
- [Future Enhancements](#future-enhancements)

---

## 🎯 About The Project

**FileVault** is a personal cybersecurity project: a secure place to store
files, where every file is encrypted before it is saved — and only the
person who uploaded it can open it again.

### Project Purpose

This project was built to show, in working code:

- **Encryption-at-rest** using AES-256-GCM authenticated encryption
- **Password-based key derivation** with PBKDF2-HMAC-SHA256
- **User login** with JWT tokens and TOTP two-factor auth
- **Safe sharing** — password-protected links, no account needed
- **File versioning** — old versions are kept, and can be restored
- **Live sync** — changes appear in every open tab instantly
- **Website only** — runs in the browser, nothing to install

### Why FileVault?

In an era where data breaches are common, FileVault gives you:

- ✅ **Encrypted storage** — files are stored as encrypted blobs, never plain text
- ✅ **Your password, your files** — only you can decrypt your own files
- ✅ **Two-factor auth** — TOTP codes + one-time backup codes
- ✅ **Share safely** — a link + a password, with expiry and revoke
- ✅ **Version history** — upload a new version, keep the old ones
- ✅ **Tamper detection** — decryption fails if a file is changed
- ✅ **Secure deletion** — deleted files are overwritten before removal
- ✅ **Audit log** — every upload, download, share and delete is recorded

---

## ✨ Features

### Core Security Features

- 🔒 **AES-256-GCM Encryption** — industry-standard authenticated encryption
- 🔑 **PBKDF2 Key Derivation** — 200,000 iterations, random salt per file
- 👤 **JWT Login** — register, log in, and get a token (24 hours)
- 🔐 **Two-Factor Auth (TOTP)** — authenticator app + QR code + 8 backup codes
- 🛡️ **Tamper Detection** — integrity check on every download
- 🗑️ **Secure Deletion** — files are overwritten with random bytes first
- 📝 **Audit Logging** — a full trail in the database, viewable in the app

### Sharing & Versions

- 🔗 **Password Share Links** — `/s/<token>`, optional expiry, download counter, revoke any time
- 🕘 **File Versioning** — same-name upload adds a version; download or restore any version
- 🌐 **Client-Side Encryption (optional)** — encrypt in the browser with WebCrypto before upload, so the server never sees the plain file

### User Experience

- 🎨 **Modern Dark UI** — clean, minimal, high contrast
- 📤 **Drag & Drop Upload** — drop a file, set a file password, done
- 🔍 **Real-time Search** — filter your files instantly
- ⚡ **Live Sync** — uploads, deletes and restores appear instantly in every open tab (WebSocket)
- 📱 **Responsive Design** — works on desktop, tablet and in the browser
- 📊 **File Management** — labels, categories and notes

---

## 🛠️ Technology Stack

### Backend

- **FastAPI** — high-performance Python web framework
- **Uvicorn** — ASGI server
- **SQLAlchemy + SQLite** — users, files, versions, shares, audit log
- **Python Cryptography** — AES-256-GCM encryption
- **PyJWT** — JWT login tokens
- **pyotp + qrcode** — TOTP two-factor auth, QR codes
- **WebSockets** — live sync (FastAPI built-in)

### Frontend

- **HTML / CSS / JavaScript** — web app, served by the backend
- **WebCrypto API** — optional browser-side encryption (AES-GCM)

> **Note:** v2.1.0 ships a minimal working web frontend. A full React
> frontend (as in the original plan) is a later step — see
> [Future Enhancements](#future-enhancements).

### Security

- **AES-256-GCM** — authenticated encryption
- **PBKDF2-HMAC-SHA256** — key derivation (600,000 iterations for accounts)
- **TOTP (RFC 6238)** — two-factor auth, 30-second codes
- **CORS** — locked to the local frontend by default

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────┐
│              USER DEVICE                        │
│  ┌──────────────────────────────────────────┐  │
│  │    Web Frontend                          │  │
│  │  • Drag & Drop UI                        │  │
│  │  • Login / Register + 2FA                │  │
│  │  • Versions, Shares, Live Sync (WS)      │  │
│  │  • Optional WebCrypto encryption         │  │
│  └──────────────────────────────────────────┘  │
│                    ↕ HTTPS / localhost           │
│  ┌──────────────────────────────────────────┐  │
│  │    FastAPI Backend                       │  │
│  │  • JWT Auth + TOTP 2FA                   │  │
│  │  • File Upload / Download / Delete       │  │
│  │  • Share Links, Versions, Audit Log      │  │
│  │  • WebSocket hub (live sync)             │  │
│  └──────────────────────────────────────────┘  │
│                    ↕                            │
│  ┌──────────────────────────────────────────┐  │
│  │    SQLite Database (filevault.db)        │  │
│  │  • users • files • file_versions         │  │
│  │  • share_links • audit_log               │  │
│  └──────────────────────────────────────────┘  │
│                    ↕                            │
│  ┌──────────────────────────────────────────┐  │
│  │    File System Storage                   │  │
│  │  • storage/files/ (encrypted blobs)      │  │
│  └──────────────────────────────────────────┘  │
└────────────────────────────────────────────────┘
```

---

## 🔐 Security Design

### Encryption Workflow

1. **Key Derivation**

   ```
   File Password + Random Salt (16 bytes)
        ↓
   PBKDF2-HMAC-SHA256 (200,000 iterations)
        ↓
   256-bit Encryption Key
   ```

2. **File Encryption**

   ```
   Original File Bytes
        ↓
   AES-256-GCM Encryption (random nonce)
        ↓
   Stored Blob: [Salt | Nonce | Ciphertext + Auth Tag]
   ```

3. **Storage**

   ```
   Server stores ONLY:
   - Encrypted blob (no plain text)
   - Metadata in SQLite (filename, size, category, timestamp)
   - Audit log (action, user, timestamp, file ID)
   - Account password hashes (never plain passwords)
   ```

### Client-Side Encryption (the Default Since v2.1.0)

Uploads are encrypted in your browser first, with WebCrypto (same
AES-256-GCM layout as the server), before they are sent. The checkbox
is ticked by default — the server never sees the plain file. Untick
it to let the server encrypt the file instead (the fallback from
earlier versions). Either way the server stores the blob as-is for
browser-encrypted files and returns it untouched on download — your
browser decrypts it.

### Share Links

When you create a share link, the server decrypts the file once (with
the file password you supply) and re-encrypts it with the **share
password** into a separate share blob. The recipient only needs the
share password — never your file password, and never an account.

### Security Properties

✅ **Confidentiality** — AES-256 protects file content
✅ **Integrity** — GCM tag catches tampering
✅ **Authenticity** — JWT login, per-file passwords, TOTP 2FA
✅ **Forward Secrecy** — unique salt per file
✅ **Tamper Resistance** — wrong password or changed file = failed decrypt
✅ **One-time backup codes** — each backup code works once, then is consumed

### Hardening (v2.1.0)

- **Security headers** on every response — HSTS, `nosniff`,
  `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, a
  Content-Security-Policy, and a Permissions-Policy.
- **Rate limiting** — login / register / 2FA: 10 attempts per IP per
  minute; share downloads: 20 per IP per minute. Over the limit the
  server answers `429 Too Many Requests` with a `Retry-After`
  header. (In-memory, per process — for real traffic, put Caddy or
  a CDN in front.)
- **Production needs a real secret** — with `FILEVAULT_ENV=production`
  the server refuses to start unless `FILEVAULT_JWT_SECRET` is set
  and at least 32 characters. The dev default is refused.
- **CORS is locked down** — only the exact origins in
  `FILEVAULT_ALLOWED_ORIGINS` (no wildcard anywhere).
- **Upload limits** — max file size is configurable
  (`FILEVAULT_MAX_UPLOAD_MB`, default 100 MB); oversized uploads get
  `413`, empty uploads get `400`.

### Honest Limits (v2.1.0)

- Client-side (browser) encryption is now the default, but the file
  password still has to be typed in the browser either way.
- Live sync is **in-process** (single uvicorn worker). With multiple
  workers a message broker would be needed.
- The rate limiter is in-memory per process — it stops casual
  guessing, not a distributed flood.
- No live deployment exists yet — the deployment configs in
  [Deployment](#-deployment) are ready to use, but nobody has
  deployed them. See [DEPLOYMENT.md](DEPLOYMENT.md).

### Threat Model

**Protected Against:**

- Unauthorised file access (JWT + per-file passwords + 2FA)
- Data breach (encrypted storage)
- File tampering (authenticated encryption)
- Weak passwords (PBKDF2 iterations)
- Guessed share links (share password + expiry + revoke)

**Not Protected Against:**

- Keyloggers on the client device
- A forgotten file password (files cannot be recovered)
- Physical access to an unlocked device

---

## 📥 Installation Guide

### Prerequisites

- **Python 3.10+**
- **Git**

### Step 1: Clone Repository

```bash
git clone https://github.com/nahshalmeethal/filevault-secure-vault.git
cd filevault-secure-vault
```

### Step 2: Backend Setup

```bash
cd backend

# Create a virtual environment
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend runs at: `http://127.0.0.1:8000`

> **Set a JWT secret in production:**
> `FILEVAULT_JWT_SECRET=$(python3 -c "import secrets; print(secrets.token_hex(32))") uvicorn app.main:app ...`
> With `FILEVAULT_ENV=production` the server will not start at all
> without a real secret (32+ characters).

### Step 2b: Environment Variables (Optional)

Copy `.env.example` to `.env` and edit it — secret, allowed origins,
upload limit, rate limits, database URL. See
[DEPLOYMENT.md](DEPLOYMENT.md) for the full table.

### Step 3: Open the App

Open `http://127.0.0.1:8000` in your browser — the website is served
by the backend itself. No separate frontend build step.

API docs: `http://127.0.0.1:8000/docs`

### Step 4: Run the Tests

```bash
python3 tests/run_tests.py
```

This starts a test server, migrates sample v1.1.0 data, registers
users, and tests auth, 2FA, versioning, sharing, client-side
encryption, live sync and the v2.1.0 hardening checks. All checks must pass (65 in v2.1.0).

### Upgrading from v1.1.0

If you have v1.1.0 JSON data (`storage/users.json`,
`storage/metadata/*.json`, `storage/audit/audit.jsonl`), import it
into the database before starting the new server:

```bash
cd backend
python3 scripts/migrate_json_to_db.py
```

It is safe to run more than once — rows that already exist are
skipped. The old JSON files are left untouched.

---

## ⚙️ How It Works

### 1. Register & Log In

```
Register → username + password (hashed with PBKDF2)
Log in   → get a JWT token (valid 24 hours)
2FA on?  → enter your authenticator code (or a backup code)
```

### 2. File Upload

```
Choose file → enter a file password → Encrypt in your browser
(WebCrypto, AES-256-GCM — on by default) → Send the encrypted blob
→ Save blob + metadata → Return file ID
Same name as an existing file? → it becomes a new version
Unticked the box? → the server encrypts the file instead.
```

### 3. File Download

```
Request file → enter the file password → Verify GCM tag
→ Decrypt → Download the original file
Browser-encrypted file? → the blob is returned as-is,
and your browser decrypts it
```

### 4. Share A File

```
Create link → file is re-encrypted with the share password
→ Recipient opens /s/<token>, enters the share password
→ Downloads the file — no account needed
```

### 5. Secure Deletion

```
Delete → Overwrite every version blob with random bytes
→ Remove file, versions and share links → Log to audit
```

---

## 📖 Usage Guide

### Adding Files

1. Register / log in (and turn on 2FA if you want it)
2. Drag & drop a file, or browse for one
3. Enter a **file password** (required, at least 8 characters)
4. Tick **"Encrypt in my browser first"** if you want client-side encryption
5. Add a label, category and notes (optional)
6. Click **Encrypt & Upload**

Uploading a file with the same name adds a **new version** — the old
ones are kept.

### Viewing Files

- Browse your file list, search by name
- **Download** with your file password
- **Versions** — see every version, download one, or restore it
- **Share** — create a password link (72-hour expiry by default)
- **Delete** — securely removes the file, all versions and its shares

⚠️ **Important:** Forgotten file passwords cannot be recovered.

### Two-Factor Auth

1. In the app, click **Set up 2FA**
2. Scan the QR code in your authenticator app (or type the secret in)
3. Enter the 6-digit code to turn 2FA on
4. **Save the 8 backup codes** — each works once, if you lose your phone

### Recent Activity

The app shows your last 10 audit entries (uploads, downloads,
shares, restores, logins).

---

## 📚 API Documentation

### Base URL

```
http://127.0.0.1:8000
```

### Auth Endpoints

```http
POST /api/auth/register
Content-Type: application/json
{"username": "alice", "password": "AlicePass123!"}

POST /api/auth/login
Content-Type: application/json
{"username": "alice", "password": "AlicePass123!"}
→ {"access_token": "<JWT>", "token_type": "bearer"}
→ or {"requires_2fa": true, "username": "alice"} when 2FA is on

POST /api/auth/login/2fa
Content-Type: application/json
{"username": "alice", "code": "123456"}
→ or {"username": "alice", "backup_code": "abcd1234"}

GET /api/auth/me
Authorization: Bearer <JWT>

POST /api/auth/2fa/setup      → {secret, provisioning_uri, qr_png_base64}
POST /api/auth/2fa/enable     {"code": "123456"} → {backup_codes: [...]}
POST /api/auth/2fa/disable    {"password": "AlicePass123!"}
```

### File Endpoints (all need `Authorization: Bearer <JWT>`)

```http
POST /api/files/upload
Content-Type: multipart/form-data
file: <file> (required)
password: string (required, 8+ chars)
label, category, notes: string (optional)
client_encrypted: "true" | "false" (optional, default false)

GET /api/files
GET /api/files/{file_id}
GET /api/files/audit

POST /api/files/{file_id}/download
Content-Type: application/json
{"password": "your-file-password"}

DELETE /api/files/{file_id}

GET  /api/files/{file_id}/versions
POST /api/files/{file_id}/versions/{version}/download
POST /api/files/{file_id}/versions/{version}/restore

POST   /api/files/{file_id}/share
Content-Type: application/json
{"password": "share-password", "file_password": "your-file-password",
 "expires_in_hours": 72}
GET    /api/files/{file_id}/shares
DELETE /api/files/{file_id}/shares/{token}
```

### Public Share Endpoints (no login needed)

```http
GET  /s/{token}
POST /s/{token}/download
Content-Type: application/json
{"password": "share-password"}
```

### Real-Time Sync

```http
WebSocket /ws?token=<JWT>
→ {"type": "file_changed", "action": "upload|delete|restore|share",
   "file_id": "...", "filename": "...", "timestamp": "..."}
```

### Health & Docs

- Health: `GET /api/health`
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

---


## 🚀 Deployment

FileVault is ready to host — free, secure, and open source. **Nothing
is deployed yet.** Pick a path in [DEPLOYMENT.md](DEPLOYMENT.md):

| Path | Card? | Always on? | Best for |
|---|---|---|---|
| **Render Free** (recommended) | ❌ No | ❌ Sleeps after 15 min idle | A demo link in 10 minutes |
| **Oracle Always Free VM** | ✅ Yes (sign-up) | ✅ Yes | A real, always-on personal vault |
| **Docker + Caddy** (own server) | — | ✅ Yes | Full control |
| **Fly.io** | ✅ Yes ($5/mo credit) | ⚠️ Sleeps unless paid | Small always-on app |

- **Render Free + Neon Postgres** is the recommended free path:
  Render needs no card, Neon (free Postgres) keeps the database
  alive when Render's disk does not.
- **Docker:** `docker compose up -d --build` (Caddy gives free
  automatic HTTPS). See `Dockerfile`, `docker-compose.yml`,
  `Caddyfile`, `render.yaml`, `fly.toml`.
- **Database:** SQLite by default; set `FILEVAULT_DATABASE_URL` to
  a `postgres://` URL for Postgres (needs `psycopg`).

---

## 🛡️ Security

- **Security headers** on every response, **rate limiting** on auth
  and share downloads, **CORS locked to exact origins**, and a
  **real JWT secret required in production** — see
  [Hardening (v2.1.0)](#hardening-v210) above.
- Full threat model, what is and is not protected, and how to report
  a vulnerability: see [SECURITY.md](SECURITY.md).
- **Before you deploy:** `FILEVAULT_ENV=production`, a long random
  `FILEVAULT_JWT_SECRET`, your exact domain in
  `FILEVAULT_ALLOWED_ORIGINS`, HTTPS on, and backups of the data
  volume.

---

## 📁 Project Structure

```
filevault-secure-vault/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app (v2.1.0) + WebSocket /ws
│   │   ├── core/
│   │   │   ├── config.py        # Settings, JWT, CORS, limits
│   │   │   │                      (validates production config)
│   │   │   ├── headers.py       # Security headers middleware
│   │   │   ├── ratelimit.py     # In-memory rate limiting
│   │   │   ├── crypto.py        # AES-256-GCM + secure delete
│   │   │   ├── database.py      # SQLite (default) or Postgres
│   │   │   │                      (via FILEVAULT_DATABASE_URL)
│   │   │   │                      Models: users, files, versions,
│   │   │   │                      shares, audit log
│   │   │   ├── security.py      # User accounts, JWT, TOTP 2FA
│   │   │   ├── storage.py       # DB-backed metadata, versions,
│   │   │   │                      shares, audit log
│   │   │   └── sync.py          # WebSocket connection manager
│   │   └── routes/
│   │       ├── auth.py          # Register / login / 2FA
│   │       ├── files.py         # Upload / list / download / delete
│   │       │                      + versions + share management
│   │       └── shares.py        # Public share links (/s/<token>)
│   ├── scripts/
│   │   └── migrate_json_to_db.py # v1.1.0 JSON → SQLite migration
│   ├── storage/                 # Created at runtime (git-ignored)
│   └── requirements.txt
├── frontend/
│   ├── index.html               # Web app (2FA, versions, shares, live)
│   ├── app.js                   # Login, upload, WebCrypto, WebSocket
│   └── styles/app.css           # Dark theme
├── tests/
│   └── run_tests.py             # End-to-end API tests (65 checks)
├── Dockerfile                 # Python 3.12-slim, non-root, healthcheck
├── docker-compose.yml         # Backend + Caddy (automatic HTTPS)
├── Caddyfile                  # Reverse proxy config
├── render.yaml                # Render Free deployment
├── fly.toml                   # Fly.io deployment
├── .env.example               # All settings, with comments
├── DEPLOYMENT.md              # Free hosting guide
├── SECURITY.md                # Threat model + reporting
├── LICENSE
├── .gitignore
└── README.md
```

---

## 📝 Changelog

### v2.1.0 (backend hardening + free hosting ready)

- **Security headers** on every response — HSTS, nosniff, frame
  deny, referrer, Content-Security-Policy, Permissions-Policy.
- **Rate limiting** — auth endpoints (login / register / 2FA)
  10/min per IP, share downloads 20/min per IP; `429` +
  `Retry-After` when hit.
- **Production needs a real JWT secret** — `FILEVAULT_ENV=production`
  refuses to start without a 32+ character `FILEVAULT_JWT_SECRET`.
- **CORS locked down** — only `FILEVAULT_ALLOWED_ORIGINS`, no
  wildcard anywhere.
- **Upload limits** — configurable max size (`FILEVAULT_MAX_UPLOAD_MB`,
  default 100 MB); oversized uploads get `413`, empty uploads `400`.
- **Client-side encryption is now the DEFAULT** — the upload box is
  ticked by default, so the server never sees plain files unless
  the user unticks it. Server-side encryption stays as fallback.
- **Optional Postgres** — set `FILEVAULT_DATABASE_URL` to a
  `postgres://` URL (needs `psycopg`); SQLite stays the default.
- **Free hosting, ready to deploy** — `Dockerfile` (non-root,
  healthcheck), `docker-compose.yml` + `Caddyfile` (automatic
  HTTPS), `render.yaml` (Render Free, no card), `fly.toml`
  (Fly.io, card needed for the $5 credit), `DEPLOYMENT.md` guide
  and `SECURITY.md`. **Nothing is deployed yet** — these are
  ready-to-use configs.
- **Tests:** `tests/run_tests.py` now has **65 checks, all passing**
  (was 55 in v2.0.1).

### v2.0.1 (website only)

- Removed the installable-app parts: the extra folder, the service
  worker, the manifest and the app icons are all gone. FileVault
  is a website only — it runs in the browser, nothing to install.
- Tests: `tests/run_tests.py` now has **55 checks, all passing**.

### v2.0.0 (complete all remaining enhancements)

- **Enhancement 2 — Database integration:** SQLite + SQLAlchemy
  replaces the JSON files. Users, files, versions, shares and the
  audit log are all in `filevault.db`. Migration script
  `backend/scripts/migrate_json_to_db.py` imports v1.1.0 JSON data
  (users, files, audit) — tested, and safe to run twice.
- **Enhancement 3 — File sharing with password links:** create a
  share link for a file, protected by its own password, optional
  expiry, download counter, revoke any time. Recipients download
  from `/s/<token>` with no account. Wrong password and expired /
  revoked links are rejected.
- **Enhancement 4 — Two-factor authentication:** TOTP setup with QR
  code + secret, verify at login, 8 one-time backup codes, disable
  with your account password.
- **Enhancement 5 — File versioning:** same-name upload adds a
  version; list, download or restore any version.
- **Enhancement 6 — Real-time sync:** WebSocket `/ws` broadcasts
  `file_changed` events to your open tabs; the frontend refreshes
  the list live.
- **Client-side encryption (opt-in):** encrypt in the browser with
  WebCrypto before upload; the server stores and returns the blob
  untouched. Same AES-256-GCM layout as the server, so both sides
  understand it.
- **Tests:** `tests/run_tests.py` now has **58 checks, all passing**
  (was 19 in v1.1.0).

### v1.1.0 (Day 1 maintenance)

- **Completed the missing core** — the repo previously had only a
  README and a `main.py` that imported a routes module that did not
  exist. The backend now actually runs.
- **Enhancement 1 — JWT auth:** register, login, token (24 h),
  protected file routes, per-user file isolation.
- **File encryption:** AES-256-GCM, PBKDF2 (200,000 iterations),
  per-file salt + nonce, secure deletion, audit log.
- **Working web frontend:** login, drag & drop upload, search,
  download, delete — served by the backend, in the browser.
- **Tests:** `tests/run_tests.py` — end-to-end API tests, all passing.
- **README rewritten** in the FileVault style, accurate to v1.1.0.

### v1.0.0 — 2026-05-21

- Initial README and project description.
- Backend skeleton (`main.py`) only — routes and frontend were missing.

---

## 🚀 Future Enhancements

- [x] User authentication (JWT) — **done in v1.1.0**
- [x] Database integration — **done in v2.0.0**
- [x] File sharing with password links — **done in v2.0.0**
- [x] Two-factor authentication — **done in v2.0.0**
- [x] File versioning — **done in v2.0.0**
- [x] Real-time sync — **done in v2.0.0**
- [ ] Full React frontend (replacing the minimal web frontend)
- [ ] Biometric unlock (fingerprint / Face ID) in the browser, with password fallback

---

## 📄 License

MIT License — see [LICENSE](LICENSE)

---

## 👨‍💻 Author

**Nahshal Meethal**

GitHub: [@nahshalmeethal](https://github.com/nahshalmeethal)
Instagram: [@_nahshalmeethal](https://www.instagram.com/_nahshalmeethal)

---

## ⚠️ Disclaimer

This is a personal project for cybersecurity learning. While it uses
industry-standard encryption, it has not undergone a professional
security audit. For production use, conduct thorough security reviews.

---

**Built with ❤️ for Cybersecurity**
