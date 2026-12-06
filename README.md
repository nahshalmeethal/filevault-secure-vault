# 🔐 FileVault — Secure File Vault System

> A secure file vault with FastAPI backend, AES-256-GCM encryption, JWT login, TOTP two-factor auth, password-protected share links, file versioning, live sync, and a mobile PWA for Android & iOS

**Version: v2.0.0** · MIT License

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-green)](https://fastapi.tiangolo.com)
[![Version](https://img.shields.io/badge/Version-v2.0.0-brightgreen)](README.md)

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
- [PWA Setup](#pwa-setup-android--ios)
- [Mobile Apps](#mobile-apps)
- [API Documentation](#api-documentation)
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
- **Cross-platform use** — desktop, Android & iOS via PWA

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
- ✅ **Mobile-first** — install it like an app with PWA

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
- 📱 **Responsive Design** — works on desktop, tablet and mobile
- 📊 **File Management** — labels, categories and notes

### Mobile & PWA

- 📲 **Progressive Web App** — install it like a native app
- 🌐 **Offline Support** — the app shell works offline (service worker)
- 🏠 **Add to Home Screen** — Android & iOS
- 📦 **Capacitor Wrapper** — `mobile/` is ready to build a real native Android/iOS app (see [Mobile Apps](#mobile-apps))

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

- **HTML / CSS / JavaScript** — minimal PWA, served by the backend
- **WebCrypto API** — optional browser-side encryption (AES-GCM)
- **Service Worker** — offline app shell
- **Web Manifest** — installable on Android & iOS

> **Note:** v2.0.0 ships a minimal working PWA frontend. A full React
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
│  │    PWA Frontend                          │  │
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

### Client-Side Encryption (optional)

Tick **"Encrypt in my browser first"** when uploading, and the file is
encrypted in your browser with WebCrypto (same AES-256-GCM layout as
the server) before it is sent. The server stores that blob as-is and
returns it untouched on download — your browser decrypts it. The
server never sees the plain file.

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

### Honest Limits (v2.0.0)

- Server-side encryption is the default. Client-side (browser)
  encryption is available as an opt-in per upload — it is not the
  default, because the file password still has to be typed in the
  browser either way.
- Live sync is **in-process** (single uvicorn worker). With multiple
  workers a message broker would be needed.
- The web UI uses plain HTTP on localhost only — never expose it on a
  network without HTTPS.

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
> `FILEVAULT_JWT_SECRET=your-long-random-secret uvicorn app.main:app ...`

### Step 3: Open the App

Open `http://127.0.0.1:8000` in your browser — the PWA is served
by the backend itself. No separate frontend build step.

API docs: `http://127.0.0.1:8000/docs`

### Step 4: Run the Tests

```bash
python3 tests/run_tests.py
```

This starts a test server, migrates sample v1.1.0 data, registers
users, and tests auth, 2FA, versioning, sharing, client-side
encryption, live sync and the PWA. All checks must pass (58 in v2.0.0).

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
Choose file → enter a file password → Encrypt (AES-256-GCM)
→ Save encrypted blob + metadata → Return file ID
Same name as an existing file? → it becomes a new version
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

## 📱 PWA Setup (Android & iOS)

### Android (Chrome / Edge)

1. Deploy to HTTPS (or open the local app)
2. Tap **Install** when prompted
3. The app appears on your home screen

### iOS (Safari)

1. Open the app in Safari
2. Tap Share → **Add to Home Screen**
3. The app icon appears

---

## 📱 Mobile Apps

**What is real:** the PWA above — installable on Android & iOS today.

**What is not real (yet):** there is no native app on the Play Store
or App Store. The `mobile/` folder holds a **Capacitor wrapper**
(config + build docs) so a real native Android/iOS app can be built
from this PWA without rewriting it. See `mobile/README.md` for the
build steps. A native build still needs to be done and tested on a
real device before any store listing.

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

## 📁 Project Structure

```
filevault-secure-vault/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app (v2.0.0) + WebSocket /ws
│   │   ├── core/
│   │   │   ├── config.py        # Settings, storage paths, JWT
│   │   │   ├── crypto.py        # AES-256-GCM + secure delete
│   │   │   ├── database.py      # SQLite models (users, files,
│   │   │   │                      versions, shares, audit log)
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
│   ├── index.html               # PWA app (2FA, versions, shares, live)
│   ├── app.js                   # Login, upload, WebCrypto, WebSocket
│   ├── styles/app.css           # Dark theme
│   ├── icons/icon-192.png       # PWA icons
│   ├── icons/icon-512.png
│   ├── manifest.webmanifest     # Installable PWA
│   └── sw.js                    # Offline service worker
├── mobile/
│   ├── capacitor.config.json    # Capacitor wrapper (Android/iOS)
│   ├── package.json
│   └── README.md                # Native build steps
├── tests/
│   └── run_tests.py             # End-to-end API tests (58 checks)
├── LICENSE
├── .gitignore
└── README.md
```

---

## 📝 Changelog

### v2.0.0 — 2026-12-07 (complete all remaining enhancements)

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
- **Enhancement 7 — Native mobile apps:** the PWA is installable on
  Android & iOS today; `mobile/` adds a Capacitor wrapper config +
  build docs. No Play Store / App Store app exists yet — that is
  stated honestly here and in `mobile/README.md`.
- **Client-side encryption (opt-in):** encrypt in the browser with
  WebCrypto before upload; the server stores and returns the blob
  untouched. Same AES-256-GCM layout as the server, so both sides
  understand it.
- **Tests:** `tests/run_tests.py` now has **58 checks, all passing**
  (was 19 in v1.1.0).

### v1.1.0 — 2026-12-07 (Day 1 maintenance)

- **Completed the missing core** — the repo previously had only a
  README and a `main.py` that imported a routes module that did not
  exist. The backend now actually runs.
- **Enhancement 1 — JWT auth:** register, login, token (24 h),
  protected file routes, per-user file isolation.
- **File encryption:** AES-256-GCM, PBKDF2 (200,000 iterations),
  per-file salt + nonce, secure deletion, audit log.
- **Working PWA frontend:** login, drag & drop upload, search,
  download, delete — served by the backend, installable on
  Android & iOS.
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
- [x] Native mobile apps — **PWA + Capacitor wrapper done in v2.0.0; real store builds still to do**
- [ ] Full React frontend (replacing the minimal PWA)
- [ ] Real native builds tested on devices + Play Store / App Store listings
- [ ] Biometric unlock (fingerprint / Face ID) in the mobile app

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
