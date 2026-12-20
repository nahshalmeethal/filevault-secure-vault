# 🔐 FileVault — Secure File Vault System

> A secure file vault with FastAPI backend, AES-256-GCM encryption, JWT login, TOTP two-factor auth, fingerprint / Face ID unlock (WebAuthn passkeys), password-protected share links, file versioning and live sync — a website, nothing to install

Live site (working now): [https://filevault-am8t.onrender.com](https://filevault-am8t.onrender.com)

Custom domain (denied 2026-12-09, not live): [https://vault.is-a.dev](https://vault.is-a.dev) — this does NOT open the site yet. Its claim (PR [#64526](https://github.com/is-a-dev/register/pull/64526)) was denied by is-a.dev ("Not Related to Software Development") and has been re-filed as PR [#65054](https://github.com/is-a-dev/register/pull/65054) with the live Render site as the preview. It will only work once it is approved and connected to Render as the custom domain. The Render URL above is the one that actually opens FileVault right now.

**Version: v5.0.0** · MIT License

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-green)](https://fastapi.tiangolo.com)
[![Version](https://img.shields.io/badge/Version-v5.0.0-brightgreen)](README.md)

---

## 📋 Table of Contents

- [About The Project](#about-the-project)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Security Design](#security-design)
- [Customization](#customization)
- [Installation Guide](#installation-guide)
- [How It Works](#how-it-works)
- [Usage Guide](#usage-guide)
- [API Documentation](#api-documentation)
- [Security](#security)
- [Project Structure](#project-structure)
- [Changelog](#changelog)
- [Future Enhancements](#future-enhancements)

---

<a id="about-the-project"></a>

## 🎯 About The Project

**FileVault** is a personal cybersecurity project: a secure place to store
files, where every file is encrypted before it is saved — and only
someone with the file password can open it again.

> **Where your account lives:** accounts, files, shares and audit
> records are stored in the database — SQLite by default, or
> Postgres when `FILEVAULT_DATABASE_URL` is set. On Render free,
> set a real Postgres URL, or accounts are lost when the service
> redeploys — the local disk is temporary. (Uploaded file blobs
> live on local disk under `storage/files/` by default, or in
> Cloudflare R2 when the four `FILEVAULT_R2_*` variables are set
> — see [Step 4](#step-4-environment-variables-optional).)

### Project Purpose

This project was built to show, in working code:

- **Encryption-at-rest** using AES-256-GCM authenticated encryption
- **Password-based key derivation** with PBKDF2-HMAC-SHA256
- **User login** with JWT tokens and TOTP two-factor auth
- **Fingerprint / Face ID unlock** — WebAuthn passkeys in the
  browser, with password login always available as a fallback
- **Safe sharing** — password-protected links, no account needed
- **File versioning** — old versions are kept, and can be restored
- **Storage usage** — see file count and space used, including old versions, in All files
- **Live sync** — changes appear in your open tabs instantly
- **Website only** — runs in the browser, nothing to install

### Why FileVault?

In an era where data breaches are common, FileVault gives you:

- ✅ **Encrypted storage** — files are stored as encrypted blobs, never plain text
- ✅ **Your password, your files** — only someone with the file password can open your files
- ✅ **Two-factor auth (optional)** — off by default, TOTP codes + one-time backup codes when you turn it on
- ✅ **Share safely** — a link + a password, with expiry and revoke
- ✅ **Version history** — upload a new version, keep the old ones
- ✅ **Storage usage** — a line in All files shows how many files you have and how much space they use, counting old versions too
- ✅ **Tamper detection** — decryption fails if a file is changed
- ✅ **Secure deletion** — deleted files are overwritten before removal
- ✅ **Audit log** — every upload, download, share and delete is recorded

---

<a id="features"></a>

## ✨ Features

### Core Security Features

- 🔒 **AES-256-GCM Encryption** — industry-standard authenticated encryption
- 🔑 **PBKDF2 Key Derivation** — 200,000 iterations, random salt per file
- 👤 **JWT Login** — register, log in, and get a token (24 hours)
- 🔐 **Two-Factor Auth (TOTP, optional)** — off by default; authenticator app + QR code + 8 backup codes when enabled
- 👆 **Fingerprint / Face ID unlock (WebAuthn passkeys)** — register a passkey in Settings → Security, then unlock from the login page instead of typing your password. Password login always works, and the option hides itself on devices/browsers without biometric support. Works alongside 2FA (passkey first, then the TOTP code). Only the public key is stored — no biometric data ever leaves your device
- 🛡️ **Tamper Detection** — integrity check on every download
- 🗑️ **Secure Deletion** — files are overwritten with random bytes first
- 📝 **Audit Logging** — a full trail in the database, viewable in the Activity view (filterable) and via `GET /api/files/audit` (last 100)

### Sharing & Versions

- 🔗 **Password Share Links** — `/s/<token>`, optional expiry, download counter, revoke any time
- 🕘 **File Versioning** — same-name upload adds a version; download or restore any version
- 🌐 **Client-Side Encryption (default)** — encrypt in the browser with WebCrypto before upload, so the server never sees the plain file
- 🧱 **In-app firewall** — IP blocklist, auto-block after abuse, optional allow list
- ☁️ **Cloudflare R2 storage (optional)** — set the four `FILEVAULT_R2_*` variables and new file blobs go to R2 (already AES-256-GCM encrypted); without them blobs stay on local disk, and blobs already on disk stay readable after R2 is switched on

### User Experience

- 🚀 **v5.0.0 — everything combined** — a landing page that presents the whole product (features, security, how it works) beside sign-in, and one cohesive app shell: **Home / Files / Upload / Shared / Activity / Settings / About** (sidebar on desktop, bottom tab bar on mobile). Home shows vault stats, storage by category, pinned and recent files
- 🧰 **One selection toolbar** — tick files in Files and every bulk action lives in one floating bar: Pin selected, Unpin selected, Set category, Make copies, Download selected (.zip), Delete selected, Clear selection (Export list (.csv) is in the Files header)
- 🗂️ **One file detail drawer** — tap any file card for Download, Pin/Unpin, Make a copy, Edit details (rename/label/category/notes), Versions (download/restore) and Share (create/list/revoke links) in one place, with grid/list view toggle in Files
- 🔗 **Shared view** — every share link you own in one list (file, downloads, expiry), copy or revoke in one click, backed by `GET /api/files/shares`
- 📜 **Activity view** — the full audit log, filterable, newest first
- ✨ **Toasts + in-app dialogs** — no browser prompt/confirm popups anywhere; confirmations and password entry happen in styled VAULT dialogs, results arrive as toasts
- 🎬 **3D cinematic design** — a rotating gold vault door and drifting gold dust play behind the whole site (Three.js, bundled — no CDN), reframed in v5 so it crowns the landing page without crossing text or forms; calm ambient mode inside the app; glass panels, gold-shimmer VAULT title, mouse parallax. Reduced-motion and data-saver visitors, and browsers without WebGL, get the gold-gradient backdrop and the identical app
- 🖥️ **React frontend** — built to a static bundle served by the same backend, no separate server; jet black + gold, big bold type, mobile-first and fully responsive, keyboard focus rings and labelled controls throughout
- 👤 **Profile photo** — upload an image (PNG, JPEG, GIF or WebP, max 2 MB), shown as a small round avatar in the top bar and in Settings
- ✏️ **Change username** — allowed: the old name becomes free and can be taken again by anyone, including you
- 🎨 **Fully customizable** — dark / light / system theme, accent colour, app name, welcome message, layout density — saved to your account
- 📤 **Multi-file Drag & Drop Upload** — pick or drop many files at once (any type, no count limit), one "Upload all", per-file done/failed
- 🔍 **Search by name, label, category or notes** — filter your files in All files instantly; the list shows how many files matched, and says so plainly when nothing matches (v3.2.0)
- 🗑️ **Bulk delete** — tick one or more files in All files (or Select all shown) and delete them all with a single confirm; any file that fails to delete is reported and stays listed (v4.2.0)
- ✏️ **Edit file details** — change a file's label, category or notes after upload, right from its row in All files (Edit details → Save details); only the fields you change are updated, and the change is written to the audit trail (v4.3.0)
- 📌 **Pin a file** — Pin any file and it stays at the top of All files whatever sort you choose; Unpin puts it back in normal order (v4.8.0)
- 📄 **Make copies of selected** — tick files in All files and duplicate them all in one click with Make copies; each copy keeps every version and opens with the same file password (v4.11.0)
- 🗂️ **Set category for selected** — tick files in All files and put them all in one category with Set category (leave it empty to clear); organise a whole batch in one click (v4.10.0)
- 📌 **Pin/unpin selected** — tick files in All files and pin or unpin them all in one click with Pin selected / Unpin selected (v4.9.0)
- ✏️ **Rename a file** — Edit details now has a Filename field too; renaming changes only the stored name (the encrypted file and its password stay the same), and a name another of your files already uses is refused so same-name versioning stays clear (v4.7.0)
- 📋 **Export list (.csv)** — download a CSV inventory of your files (filename, label, category, size, versions, dates, notes) from All files; metadata only — no file contents, no passwords — and cells that look like spreadsheet formulas are escaped so they cannot run when opened (v4.6.0)
- 📄 **Make a copy** — one click copies a file (every version) to a new file named `name (copy).ext`; the encrypted blobs are copied as-is, so the copy opens with the same file password and browser-encrypted files stay browser-encrypted (v4.5.0)
- 📦 **Download selected as one ZIP** — tick files in All files and download them all as a single `vault-files.zip`; one file password is applied to every selected file, and any file that will not decrypt with it (or is browser-encrypted) is skipped and named instead of failing the whole download (v4.4.0)
- 🗂️ **Filter by category** — a Category dropdown in All files lists the categories on your files, so you can narrow the list to one kind of file; it works together with search and sort, and the match count updates to match (v3.3.0)
- ↕️ **Sort your files** — All files can be sorted by newest, oldest, name A–Z / Z–A, or largest / smallest (v3.1.0)
- ⚡ **Live Sync** — uploads, deletes and restores appear instantly in every open tab (WebSocket)
- 🌐 **Works in any browser** — narrow, centred layout on desktop and tablet, no app to install
- 📊 **File Management** — labels, categories and notes

---

<a id="technology-stack"></a>

## 🛠️ Technology Stack

### Backend

- **FastAPI** — high-performance Python web framework
- **Uvicorn** — ASGI server
- **SQLAlchemy + SQLite** — users, files, versions, shares, audit log
- **Python Cryptography** — AES-256-GCM encryption
- **PyJWT** — JWT login tokens
- **pyotp + qrcode** — TOTP two-factor auth, QR codes
- **WebSockets** — live sync (FastAPI built-in)
- **WebAuthn (passkeys)** — fingerprint / Face ID unlock, implemented
  with the standard library + `cryptography` (ES256/RS256 signature
  verification, no extra dependency); public keys live in the
  `webauthn_credentials` table
- **S3-compatible object storage** — Cloudflare R2 via a small
  standard-library SigV4 client (`backend/app/core/blobstore.py`,
  no boto3); local disk is the fallback when the R2 variables
  are not set
- **SQL** — `backend/sql/schema.sql` is the real database schema: all
  8 tables, mirroring `backend/app/core/database.py` exactly
- **Shell** — `scripts/start.sh` sets up and starts the server,
  `scripts/test.sh` runs the test suite (both work from anywhere)

### Frontend

- **React 19** — the web app (`frontend/src/`, JSX components for
  login / register / 2FA / dashboard / settings), built with
  **esbuild** into `frontend/dist/bundle.js` by `frontend/build.sh`
  (needs Node 18+ at build time only). The built bundle is checked
  into the repo and served by the FastAPI backend — no separate
  server, no Node runtime in production. Rebuild after any change
  under `frontend/src/`: `frontend/build.sh`
- **WebCrypto API** — optional browser-side encryption (AES-GCM)
- **Three.js** — the cinematic 3D scene (`frontend/src/cinema.js`,
  rotating gold vault door + gold dust + mouse parallax), bundled
  with esbuild into the same `bundle.js` — no runtime CDN, and a
  CSS-gradient fallback when WebGL is unavailable

> **Note:** Since v2.4.0, the web frontend is a jet black + gold
> armor design — VAULT in full caps, centred, with a gold shield
> mark; login page, register page, dashboard with a menu and
> numbered sections. Jet black (#000) + gold (#c9a227) is the
> default look. The React frontend replaced the minimal static
> frontend in v3.0.0, keeping the same look and every feature.
> In v4.0.0 the armor went cinematic 3D: the vault door and gold
> dust play behind the app, panels turned to glass, and the title
> shimmers gold.

### Security Stack

- **AES-256-GCM** — authenticated encryption
- **PBKDF2-HMAC-SHA256** — key derivation (600,000 iterations for accounts)
- **TOTP (RFC 6238)** — two-factor auth, 30-second codes
- **CORS** — locked to the local frontend by default

---

<a id="architecture"></a>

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
│  │  • appearance_settings • user_avatars  │  │
│  └──────────────────────────────────────────┘  │
│                    ↕                            │
│  ┌──────────────────────────────────────────┐  │
│  │    File System Storage                   │  │
│  │  • storage/files/ (encrypted blobs)      │  │
│  └──────────────────────────────────────────┘  │
└────────────────────────────────────────────────┘
```

---

<a id="security-design"></a>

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
✅ **Unique salt per file** — every file gets its own encryption key
✅ **Tamper Resistance** — wrong password or changed file = failed decrypt
✅ **One-time backup codes** — each backup code works once, then is consumed

### Two-Factor Auth — Optional, Off by Default (v2.2.0)

2FA is **never forced**. A new account has it off, and login works
with just a password. Turn it on in Settings → Two-factor
authentication only if you want it: scan the QR code, enter a code, save the 8 one-time backup
codes. With 2FA on, login is two steps — password first (the server
returns a 5-minute challenge token), then your authenticator code
or a backup code. Turn it off again with your account password **or**
an authenticator code. `GET /api/auth/2fa/status` tells the app
whether it is on. Backup codes are wiped when 2FA is turned off.

### Username & Password Rules (v2.2.0)

Enforced server-side, at registration and at password change (the
register and change-password forms show the rules as a checklist
that ticks off live as you type):

- **Username:** 3–30 characters, letters / numbers / underscore /
  dot only, no spaces. Trimmed and lowercased, so `Nahshal` and
  `nahshal` are the same name — a username can only be taken once.
  `GET /api/auth/username-available?username=...` checks live
  while you type. Since v2.3.0 the username can also be changed:
  `POST /api/auth/change-username` (account password required) —
  the old name becomes free and can be taken again, see
  [Change Username](#change-username) below.
- **Password:** at least 8 characters, at least one letter, at
  least one number, at least one special character
  (`! @ # $ % ^ & * _ - + =`). A failed rule gets its own clear
  message naming exactly which rule failed.

### Firewall (v2.2.0)

- **In-app firewall** — an IP blocklist in the backend. An IP is
  auto-blocked for 1 hour after 20 failed logins or 50 rate-limit
  hits within 10 minutes; blocked IPs get `403` and the attempt is
  written to the audit log. `FILEVAULT_BLOCKED_IPS` is a manual
  deny list; `FILEVAULT_ALLOWED_IPS`, when set, means only those
  IPs can reach the API at all. All of it is in-memory per process
  — for multi-worker setups, use a proxy-level firewall.

### Hardening (v2.1.0)

- **Security headers** on every response — HSTS, `nosniff`,
  `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, a
  Content-Security-Policy, and a Permissions-Policy.
- **Rate limiting** — login / register / 2FA: 10 attempts per IP per
  minute; share downloads: 20 per IP per minute. Over the limit the
  server answers `429 Too Many Requests` with a `Retry-After`
  header. (In-memory, per process — for real traffic, put a reverse
  proxy with rate limiting in front.)
- **Production needs a real secret** — with `FILEVAULT_ENV=production`
  the server refuses to start unless `FILEVAULT_JWT_SECRET` is set
  and at least 32 characters. The dev default is refused.
- **CORS is locked down** — only the exact origins in
  `FILEVAULT_ALLOWED_ORIGINS` (no wildcard anywhere).
- **Upload limits** — max file size is configurable
  (`FILEVAULT_MAX_UPLOAD_MB`, default 1024 MB = 1 GB); oversized uploads get
  `413`, empty uploads get `400`.

### Uploads — Any Type, Unlimited Count (v2.2.0)

- **Every file type can be uploaded** — documents, images, video,
  audio, archives, code, anything. There is no extension or MIME
  whitelist anywhere in the code.
- **No limit on how many files you can upload** — no per-user file
  count cap or quota exists.
- **Per-file size limit stays: 1 GB per file** (default
  `FILEVAULT_MAX_UPLOAD_MB=1024`, changeable in `.env`). It protects
  the server's disk, and it is per file, not a total cap.
- Safety checks that are not type-based: empty files are rejected,
  filenames are sanitised (no path traversal), and blobs are stored
  by internal id, never by the raw user filename.

### Honest Limits

- Client-side (browser) encryption is now the default, but the file
  password still has to be typed in the browser either way.
- Live sync is **in-process** (single uvicorn worker). With multiple
  workers a message broker would be needed.
- The rate limiter and the in-app firewall are in-memory per
  process — they stop casual guessing, not a distributed flood.
- Fingerprint / Face ID unlock was verified end-to-end with real
  WebAuthn payloads (P-256 key, signed assertions) in the test
  suite, but it has **not been tested on a real device or browser
  yet** — the button hides itself where WebAuthn is unavailable,
  and password login always works. Attestation formats accepted
  are `none` and `packed` self-attestation only (no certificate
  chains).
- R2 storage was verified against a fake S3 server in the test
  suite, but it has **not been connected to a real Cloudflare R2
  bucket yet** — no account or bucket exists. Until the four
  `FILEVAULT_R2_*` variables are set, blobs stay on local disk.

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

<a id="installation-guide"></a>

## 📥 Installation Guide

### Prerequisites

- **Python 3.10+**
- **Git**

### Step 1: Clone Repository

```bash
git clone https://github.com/nahshalmeethal/filevault-secure-vault.git
cd filevault-secure-vault
```

Every command after this one runs from inside that
`filevault-secure-vault` folder. If a command says "No such file",
you are in the wrong folder — `cd` back into it first.

### Step 2: Start the Server (Quick Way)

```bash
scripts/start.sh
```

That checks Python is installed, creates `.venv` if needed,
installs the dependencies, and starts the server on port 8000.
`FILEVAULT_PORT=9000 scripts/start.sh` uses another port.
`scripts/start.sh --check` sets everything up without starting
the server. The script works from any directory.

> **On Windows:** `scripts/start.sh` is a bash script — it needs
> Git Bash (or WSL). It does **not** run in Command Prompt.
> On Windows Command Prompt, use the Windows block in Step 3.

### Step 3: Start the Server (Manual Way)

From the repo root (`filevault-secure-vault` folder from Step 1).

**Linux / macOS** (bash — the `#` lines are comments, type only
the other lines):

```bash
# Create a virtual environment
python3 -m venv .venv
source .venv/bin/activate

# Install dependencies
pip install -r backend/requirements.txt

# Run the server
uvicorn app.main:app --host 127.0.0.1 --port 8000 --app-dir backend
```

**Windows Command Prompt** (no `#` comment lines, no `source` —
neither works in CMD; type every line exactly as shown):

```cmd
python -m venv .venv
.venv\Scripts\activate
pip install -r backend\requirements.txt
uvicorn app.main:app --host 127.0.0.1 --port 8000 --app-dir backend
```

Backend runs at: `http://127.0.0.1:8000`

> **Set a JWT secret in production:** with
> `FILEVAULT_ENV=production` the server will not start at all
> without a real secret (32+ characters). Make one first:
>
> Linux / macOS:
> `FILEVAULT_JWT_SECRET=$(python3 -c "import secrets; print(secrets.token_hex(32))") uvicorn app.main:app --host 127.0.0.1 --port 8000 --app-dir backend`
>
> Windows Command Prompt (same window you will start the server
> in — `set` only lasts for that window):
> ```cmd
> python -c "import secrets; print(secrets.token_hex(32))"
> set FILEVAULT_JWT_SECRET=paste-the-secret-here
> set FILEVAULT_ENV=production
> uvicorn app.main:app --host 127.0.0.1 --port 8000 --app-dir backend
> ```
>
> Windows PowerShell instead:
> ```powershell
> $env:FILEVAULT_JWT_SECRET = "paste-the-secret-here"
> $env:FILEVAULT_ENV = "production"
> uvicorn app.main:app --host 127.0.0.1 --port 8000 --app-dir backend
> ```


### Step 4: Environment Variables (Optional)

From the repo root, copy `.env.example` to `.env` and edit it:

```bash
cp .env.example .env
```

Windows Command Prompt: `copy .env.example .env`

It documents every setting — secret, allowed origins, upload
limit, rate limits, database URL.

### Step 5: Open the App

Open `http://127.0.0.1:8000` in your browser — the website is served
by the backend itself. The React bundle is already built and checked
in (`frontend/dist/bundle.js`), so there is no build step to run it.
(To change the frontend, edit `frontend/src/` and rebuild with
`frontend/build.sh` — that needs Node 18+.)

API docs: `http://127.0.0.1:8000/docs`

### Step 6: Run the Tests

From the repo root:

```bash
scripts/test.sh
# or: python3 tests/run_tests.py
```

Windows Command Prompt (`scripts/test.sh` is bash, so it does not
run in CMD — use Git Bash for it, or run the tests directly after
Step 3 installed the dependencies):

```cmd
python tests\run_tests.py
```

This starts a test server, migrates sample v1.1.0 data, registers
users, and tests auth, 2FA, versioning, sharing, client-side
encryption, live sync and the v2.1.0 hardening checks. All checks must pass (see the Changelog for the v3.0.0 count — 184).

### Upgrading from v1.1.0

If you have v1.1.0 JSON data (`storage/users.json`,
`storage/metadata/*.json`, `storage/audit/audit.jsonl`), import it
into the database before starting the new server:

```bash
cd backend
python3 scripts/migrate_json_to_db.py
cd ..
```

Windows Command Prompt: same three lines, but `python` instead
of `python3` (`cd backend`, `python scripts\migrate_json_to_db.py`,
`cd ..`).

It is safe to run more than once — rows that already exist are
skipped. The old JSON files are left untouched.

---

<a id="how-it-works"></a>

## ⚙️ How It Works

### 1. Register & Log In

The site opens on a landing page presenting the whole product
(features, security, how it works) beside the sign-in card.

```
Register → its own page: username (3–30 chars, unique) + strong
           password (8+ chars, letter + number + special char)
           → back to the login page
Log in   → get a JWT token (valid 24 hours) → dashboard
2FA on?  → password first (5-minute challenge token), then your
           authenticator code (or a backup code), on its own screen
Dashboard → app shell (sidebar / mobile bottom tabs):
           Home, Files, Upload, Shared, Activity, Settings,
           About. Default view is Home.
```

### 2. File Upload

```
Pick / drop MANY files at once (any type, no count limit) →
they queue up (name, size, type, remove button) → enter a file
password → Encrypt in your browser (WebCrypto, AES-256-GCM — on
by default) → "Upload all" sends them in one request
(POST /api/files/upload-many) → each file reports done/failed
on its own; one bad file never stops the others.
Same name as an existing file? → it becomes a new version.
Unticked the box? → the server encrypts the file instead.
Single-file upload (POST /api/files/upload) still works as before.
Per-file limit: 1 GB (FILEVAULT_MAX_UPLOAD_MB, default 1024).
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

<a id="usage-guide"></a>

## 📖 Usage Guide

### Adding Files

1. Register / log in (and turn on 2FA if you want it)
2. Drag & drop files, or browse for many at once — any type, no
   limit on the number of files
3. Queued files show name, size and type; remove any you don't want
4. Enter a **file password** (required, at least 8 characters) —
   it applies to the whole batch
5. Tick **"Encrypt in my browser first"** if you want client-side encryption
6. Add a label, category and notes (optional)
7. Click **Upload all** — each file reports done/failed
   on its own

Uploading a file with the same name adds a **new version** — the old
ones are kept. Each file may be up to 1 GB.

### Two-Factor Auth

Two-factor auth is **optional and off by default** — your account
works fine without it. To turn it on:

1. In the app, open **Settings → Security → Two-factor authentication** and click **Turn on 2FA**
2. Scan the QR code in your authenticator app (or type the secret in)
3. Enter the 6-digit code to turn 2FA on
4. **Save the 8 backup codes** — each works once, if you lose your phone

To turn it off again, click **Turn off 2FA** and give your account
password **or** an authenticator code. Turning it off wipes the
backup codes.

### Fingerprint / Face ID

In **Settings → Fingerprint / Face ID**, click **Register
fingerprint / Face ID** and follow your device's prompt — your
fingerprint or Face ID never leaves the device; only a public key
is stored. On the login page, enter your username and click
**Unlock with fingerprint / Face ID** instead of typing your
password. If 2FA is on, the authenticator code is still asked
afterwards. Your password always keeps working, and you can
remove a passkey in Settings at any time. On a device or browser
without biometric support the option simply does not appear.

### Change Password

In **Settings → Profile**: enter your current password and a new one.
The new password must follow the same rules as registration (8+
characters, a letter, a number, a special character) — the checklist
ticks off live as you type.

### Change Username

In **Settings → Profile**: enter a new username and your password,
then confirm. Your old username becomes free as soon as you change
it — anyone can register it or change back to it, including you.

### Profile Photo

In **Settings → Profile**: upload a PNG, JPEG, GIF or WebP image
(max 2 MB). It shows as a small round avatar in the top bar and in
Settings, and stays after you log out and back in.

### Viewing Files

- **Home** shows stats, pinned files and the newest uploads
- **Files** shows everything; search by name, label, category
  or notes, filter by category, sort, grid/list toggle
- Tap any file for its detail drawer: download, edit, versions,
  share, pin, copy, delete — all in one place
- **Download** with your file password
- **Versions** — see every version, download one, or restore it
- **Share** — create a password link (in the app it expires in 72 hours by default; the API itself leaves a link open-ended unless you pass `expires_in_hours`)
- **Delete** — securely removes the file, all versions and its shares

⚠️ **Important:** Forgotten file passwords cannot be recovered.

### Recent Activity

The **Activity** view shows your audit log (uploads, downloads,
shares, restores, logins), newest first and filterable.

<a id="customization"></a>

## 🎨 Customization

Make FileVault yours in **Settings → Appearance**. The panel has:

- **Theme** — Dark, Light, or System (follows your device)
- **Accent colour** — 6 presets plus a custom colour picker
- **App name** — rename the vault (shown in the header + tab)
- **Welcome message** — your own tagline under the title
- **Layout density** — Comfortable or Compact
- **Reset to defaults** — back to the jet black + gold VAULT look

Everything changes the site **live** (the whole site runs on CSS
variables) and is **saved to your account**
(`GET` / `PUT /api/settings/appearance`, login required) — so your
look follows you to any device. A copy is also kept in the browser,
so your look applies before you log in. The default look is the
current jet black + gold one, so nothing changes if you touch nothing.

---

<a id="api-documentation"></a>

## 📚 API Documentation

### Base URL

```
http://127.0.0.1:8000
```

### Auth Endpoints

```http
GET /api/auth/username-available?username=alice
→ {"username": "alice", "available": true, "reason": null}

POST /api/auth/register
Content-Type: application/json
{"username": "alice", "password": "AlicePass123!"}
→ 201 {"username": "alice", "totp_enabled": false}
→ 400 if the username is taken or the password is weak

POST /api/auth/login
Content-Type: application/json
{"username": "alice", "password": "AlicePass123!"}
→ {"access_token": "<JWT>", "token_type": "bearer"}
→ or {"requires_2fa": true, "username": "alice",
      "challenge_token": "<5-minute token>"} when 2FA is on
POST /api/auth/login/2fa
Content-Type: application/json
{"challenge_token": "<from login>", "code": "123456"}
→ or {"challenge_token": "...", "backup_code": "abcd1234"}
→ (username still accepted instead of the token, for old clients)

GET /api/auth/me
Authorization: Bearer <JWT>

POST /api/auth/change-password
Authorization: Bearer <JWT>
{"current_password": "AlicePass123!", "new_password": "NewPass456!"}

POST /api/auth/change-username
Authorization: Bearer <JWT>
{"new_username": "robert", "password": "AlicePass123!"}
→ {"username": "robert", "access_token": "<fresh JWT>"}
→ The old username becomes free and can be taken again. The new
  name must be free among live accounts.

GET /api/auth/2fa/status      → {"totp_enabled": false}  (2FA is optional)
POST /api/auth/2fa/setup      → {secret, provisioning_uri, qr_png_base64}
POST /api/auth/2fa/enable     {"code": "123456"} → {backup_codes: [...]}
POST /api/auth/2fa/disable    {"password": "AlicePass123!"} or {"code": "123456"}
```

### Biometric Unlock Endpoints (WebAuthn passkeys, v3.0.0)

```http
POST /api/auth/webauthn/register/options
Authorization: Bearer <JWT>
→ {challenge, rp, user, pubKeyCredParams, authenticatorSelection}
→ the browser creates the credential with navigator.credentials.create()

POST /api/auth/webauthn/register/verify
Authorization: Bearer <JWT>
{id, rawId, response: {attestationObject, clientDataJSON}, type}
→ {"credential_id": "...", "detail": "Passkey registered."}

GET /api/auth/webauthn/credentials
Authorization: Bearer <JWT>
→ [{credential_id, name, algorithm, created_at}]

DELETE /api/auth/webauthn/credentials/{credential_id}
Authorization: Bearer <JWT>
→ {"removed": "<credential_id>"}

POST /api/auth/webauthn/login/options
{"username": "alice"}
→ {challenge, rpId, allowCredentials: [{type, id}]}
→ 404 when no passkey is registered for that username

POST /api/auth/webauthn/login/verify
{id, rawId, response: {authenticatorData, clientDataJSON, signature}, type}
→ {"access_token": "<JWT>", "token_type": "bearer"}
→ or {"requires_2fa": true, "challenge_token": "..."} when 2FA is on
→ password login always keeps working alongside passkeys
```

### Appearance Endpoints (all need `Authorization: Bearer <JWT>`)

```http
GET /api/settings/appearance
→ {"theme": "dark", "accent": "#c9a227", "app_name": "VAULT",
   "welcome_message": "...", "density": "comfortable"}

PUT /api/settings/appearance
Content-Type: application/json
{"theme": "light", "accent": "#22c55e", "app_name": "My Vault",
 "welcome_message": "My files, my rules.", "density": "compact"}
→ the saved look (invalid values get 400)

POST /api/settings/avatar
Authorization: Bearer <JWT>
Content-Type: multipart/form-data
avatar: <image file> (PNG, JPEG, GIF or WebP, max 2 MB)
→ {"detail": "Avatar saved.", "content_type": "image/png", "size": 1234}

GET /api/settings/avatar
Authorization: Bearer <JWT>
→ the photo bytes (404 when no photo is set)
```

### File Endpoints (all need `Authorization: Bearer <JWT>`)

```http
POST /api/files/upload
Content-Type: multipart/form-data
file: <file> (required)
password: string (required, 8+ chars)
label, category, notes: string (optional)
client_encrypted: "true" | "false" (optional, default false)

POST /api/files/upload-many
Content-Type: multipart/form-data
files: <file> (repeatable — several files in one request)
password, label, category, notes, client_encrypted: as above
→ {"uploaded": 2, "failed": 1, "results": [
    {"filename": "a.txt", "file_id": "...", "status": "ok"},
    {"filename": "empty.txt", "status": "error",
     "detail": "Uploaded file is empty."}]}
Any file type, unlimited count, 1 GB per file.

GET /api/files
GET /api/files/{file_id}
GET /api/files/audit
→ the last 100 audit entries for your account

PATCH /api/files/{file_id}
Content-Type: application/json
{"filename": "new-name.txt", "label": "new label",
 "category": "Personal", "notes": "…"}
→ only the fields sent are changed; returns the updated file.
Renaming (v4.7.0) changes only the stored filename — an empty
name is 400 and a name another of your files uses is 409.
Another user's file (or a missing one) returns 404.

POST /api/files/{file_id}/download
Content-Type: application/json
{"password": "your-file-password"}

POST /api/files/download-zip
Content-Type: application/json
{"file_ids": ["<id>", "<id>"], "password": "shared-file-password"}
→ one ZIP of the files that decrypt with that password; files that
will not decrypt (or are browser-encrypted) are skipped and named
in the X-Zip-Skipped response header.

POST /api/files/{file_id}/duplicate
→ a copy of the file (every version) named "name (copy).ext"
  ("(copy 2)", "(copy 3)"... if taken); the encrypted blobs are
  copied as-is, so it opens with the same file password. Share
  links are not copied. Another user's file returns 404.

GET  /api/files/export.csv
→ CSV inventory of your files (metadata only: filename, label,
  category, size, versions, dates, notes — no contents, no
  passwords); formula-like cells are escaped. Login required;
  you only ever see your own files.

POST /api/files/{file_id}/pin
Content-Type: application/json
{"pinned": true}
→ pins the file (false unpins); pinned files stay at the top
of All files. Idempotent; another user's file returns 404.
File metadata now carries a "pinned" flag.

POST /api/files/pin-many
Content-Type: application/json
{"file_ids": ["<id>", "<id>"], "pinned": true}
→ pins (or unpins, with false) every selected file in one
request; duplicate ids are counted once, an empty selection
is 400, and if any id is not your file the whole request is
404 with no partial update. Returns the updated count.

POST /api/files/duplicate-many
Content-Type: application/json
{"file_ids": ["<id>", "<id>"]}
→ copies every selected file (every version) in one request,
named "name (copy).ext" ("(copy 2)"... if taken); the encrypted
blobs are copied as-is, so each copy opens with the same file
password as its original. Share links are not copied. Duplicate
ids are counted once, an empty selection is 400, and if any id
is not your file (or a blob is missing) the whole request is
404 with no partial copies. Returns {"copied": n, "copies": [...]}.

POST /api/files/category-many
Content-Type: application/json
{"file_ids": ["<id>", "<id>"], "category": "Study"}
→ sets that category on every selected file in one request
(empty category clears it; same 50-char cap as upload).
Duplicate ids are counted once, an empty selection is 400,
and if any id is not your file the whole request is 404 with
no partial update. Returns the category and updated count.

DELETE /api/files/{file_id}

GET  /api/files/{file_id}/versions
POST /api/files/{file_id}/versions/{version}/download
POST /api/files/{file_id}/versions/{version}/restore

POST   /api/files/{file_id}/share
Content-Type: application/json
{"password": "share-password", "file_password": "your-file-password",
 "expires_in_hours": 72}
GET    /api/files/shares
→ every share link you own (v5.0.0, for the Shared view),
  each with its file's filename, download count and expiry
GET    /api/files/{file_id}/shares
→ only that file's share links (truly per-file since v5.0.0)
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



<a id="security"></a>

## 🛡️ Security

- **Security headers** on every response, **rate limiting** on auth
  and share downloads, **CORS locked to exact origins**, and a
  **real JWT secret required in production** — see
  [Hardening (v2.1.0)](#hardening-v210) above.
- **Optional 2FA** (off by default), **username & password rules**,
  and an **in-app firewall** (IP blocklist + auto-block + optional
  allow list) — see
  [Two-Factor Auth — Optional, Off by Default (v2.2.0)](#two-factor-auth--optional-off-by-default-v220),
  [Username & Password Rules (v2.2.0)](#username--password-rules-v220)
  and [Firewall (v2.2.0)](#firewall-v220) above.
- Full threat model, what is and is not protected, and how to report
  a vulnerability: see [SECURITY.md](SECURITY.md).
- **Before going live:** `FILEVAULT_ENV=production`, a long random
  `FILEVAULT_JWT_SECRET`, your exact domain in
  `FILEVAULT_ALLOWED_ORIGINS`, HTTPS on, and backups of the data
  volume.

---

<a id="project-structure"></a>

## 📁 Project Structure

```
filevault-secure-vault/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI app (v4.11.0) + WebSocket /ws
│   │   ├── __init__.py
│   │   ├── core/
│   │   │   ├── __init__.py
│   │   │   ├── config.py        # Settings, JWT, CORS, limits, R2 vars
│   │   │   │                      (validates production config)
│   │   │   ├── headers.py       # Security headers middleware
│   │   │   ├── ratelimit.py     # In-memory rate limiting
│   │   │   ├── firewall.py      # In-app IP firewall
│   │   │   ├── crypto.py        # AES-256-GCM + secure delete
│   │   │   ├── blobstore.py     # File blobs: local disk or R2
│   │   │   │                      (S3-compatible, SigV4, stdlib)
│   │   │   ├── webauthn.py      # Passkey challenges, attestation /
│   │   │   │                      assertion verification (ES256/RS256)
│   │   │   ├── database.py      # SQLite (default) or Postgres
│   │   │   │                      (via FILEVAULT_DATABASE_URL)
│   │   │   │                      Models: users, files, versions,
│   │   │   │                      shares, audit log, appearance,
│   │   │   │                      avatars, webauthn credentials
│   │   │   ├── security.py      # User accounts, JWT, TOTP 2FA,
│   │   │   │                      username change (no lock)
│   │   │   ├── storage.py       # DB-backed metadata, versions,
│   │   │   │                      shares, audit log
│   │   │   └── sync.py          # WebSocket connection manager
│   │   └── routes/
│   │       ├── __init__.py
│   │       ├── auth.py          # Register / login / 2FA /
│   │       │                      change username / change password
│   │       ├── webauthn.py      # Passkey register / login / list /
│   │       │                      remove (fingerprint / Face ID)
│   │       ├── files.py         # Upload (+ upload-many) / list /
│   │       │                      download / delete + versions + shares
│   │       ├── settings.py      # Appearance settings (customization) +
│   │       │                      profile photo (avatar)
│   │       └── shares.py        # Public share links (/s/<token>)
│   ├── sql/
│   │   └── schema.sql           # Real SQL schema: all 8 tables,
│   │                              mirrors database.py exactly
│   ├── scripts/
│   │   └── migrate_json_to_db.py # v1.1.0 JSON → SQLite migration
│   ├── storage/                 # Created at runtime (git-ignored)
│   └── requirements.txt
├── scripts/
│   ├── start.sh                 # Set up (.venv) and start the server
│   └── test.sh                  # Set up (.venv) and run the tests
├── frontend/
│   ├── index.html               # React shell (mounts the bundle)
│   ├── build.sh                 # Build the React bundle (Node 18+)
│   ├── package.json             # react, react-dom, esbuild
│   ├── package-lock.json
│   ├── src/                     # React app source (JSX)
│   │   ├── index.jsx            # Entry point (createRoot)
│   │   ├── App.jsx              # Login / register / 2FA views,
│   │   │                          appearance, biometric login button
│   │   ├── Dashboard.jsx        # Top bar, menu, upload / recent /
│   │   │                          all files panels, live sync
│   │   ├── files.jsx            # File rows (download / versions /
│   │   │                          share inline) + upload queue
│   │   ├── settings.jsx         # Avatar, username/password change,
│   │   │                          customize, 2FA, passkeys, audit
│   │   ├── api.js               # fetch wrapper + JWT session
│   │   ├── crypto.js            # WebCrypto encrypt/decrypt
│   │   ├── webauthn.js          # navigator.credentials helpers
│   │   └── util.jsx             # Appearance defaults, shield mark
│   ├── dist/
│   │   └── bundle.js            # Built React bundle (checked in,
│   │                              served by the backend)
│   └── styles/app.css           # Jet black + gold armor theme,
│                                  numbered sections, CSS variables
├── tests/
│   └── run_tests.py             # End-to-end API tests (see Changelog)
├── .env.example               # All settings, with comments
├── .dockerignore
├── .gitignore
├── Caddyfile                  # Reverse proxy + automatic HTTPS
├── Dockerfile                 # Container image (python:3.12-slim)
├── docker-compose.yml         # Docker + Caddy self-hosting
├── fly.toml                   # Fly.io deployment config
├── render.yaml                # Render Free deployment config
├── DEPLOYMENT.md              # Deployment guide (not in this README)
├── SECURITY.md                # Threat model + reporting
├── LICENSE
└── README.md
```

---

<a id="changelog"></a>

## 📝 Changelog

### v5.0.0 (major redesign — everything combined)

- **Reimagined front door** — the login page is now a landing
  page presenting everything FileVault is and does: hero,
  full feature catalogue, security section (including the
  honest "forgotten file password = unrecoverable" limit) and
  how-it-works, beside the sign-in card. Register and 2FA got
  the same treatment; password show/hide added.
- **One app shell** — sidebar navigation on desktop, bottom
  tab bar on mobile: Home (stats, storage-by-category bars,
  pinned, recently added, quick actions), Files, Upload,
  Shared, Activity, Settings, About. The old hidden menu and
  one-panel-at-a-time dashboard are gone.
- **Combined actions** — one floating selection toolbar holds
  every bulk action (pin/unpin, set category, make copies,
  ZIP download, delete, clear); one file detail drawer holds
  every per-file action (download, pin, copy, edit details,
  versions, share create/list/revoke, delete) behind tabs.
  Files gained a grid/list toggle; file cards show type,
  category, label, version and date at a glance.
- **Shared + Activity views** — all your share links in one
  place (copy/revoke) via new `GET /api/files/shares`
  (owner-scoped, includes filename); the per-file share list
  now truly filters to that file (it previously returned all
  your shares). The audit log moved from Settings into a
  filterable Activity view.
- **No browser popups** — every `prompt`/`confirm`/`alert`
  replaced with in-app dialogs; results arrive as toasts.
  Settings regrouped into Profile / Appearance / Security
  cards, and the appearance Reset button now actually saves
  the defaults (it previously re-saved the old look).
- **Design system** — one jet black + gold system with
  Telegram pill clarity and tasteful Instagram gradient
  accents, consistent cards/empty/loading states, accessible
  focus rings, labels and 44px+ touch targets, mobile-first
  responsive layout. The 3D vault door was reframed smaller
  and high-right so it never crosses text or forms, and is
  skipped entirely for reduced-motion / data-saver visitors.
- **Nothing removed** — auth, optional TOTP 2FA, WebAuthn
  passkeys, multi drag-drop upload (any type, 1 GB), search/
  sort/category filter, pin + bulk pin, bulk category, copy
  + bulk copies, rename, edit details, bulk delete, ZIP,
  CSV export, password share links, versioning, audit log,
  storage usage, appearance, profile photo, username change,
  live sync, IP firewall, rate limiting, security headers
  and browser encryption by default all work as before; API
  contracts are unchanged apart from the added shares list.
  Verified visually in a real browser (landing, home, files,
  selection toolbar, detail drawer, upload, shared, activity,
  settings, about, mobile home/files/detail/landing).
  273 checks total in `tests/run_tests.py`.

### v4.11.0 (make copies of selected)

- **Make copies of selected** — tick files in All files and
  use the new Make copies button to duplicate them all in
  one click, instead of copying one file at a time. New
  `POST /api/files/duplicate-many`
  (`{"file_ids": [...]}`) copies every version's encrypted
  blob as-is under a new id named "name (copy).ext"
  ("(copy 2)"... if taken), so each copy opens with the
  same file password as its original and browser-encrypted
  files stay browser-encrypted; label/category/notes are
  kept, share links are not copied. Duplicate ids counted
  once, empty selection 400, every id and version blob
  checked before anything is copied (another user's file
  is 404 with no partial copies), audit-logged once as
  "duplicate_many" and pushed over live sync. The single
  "Make a copy" endpoint now shares the same copy helper.
  Implemented in `backend/app/routes/files.py` and
  `frontend/src/Dashboard.jsx`. 269 checks total in
  `tests/run_tests.py`.

### v4.10.0 (set category for selected)

- **Set category for selected** — tick files in All files and
  use the new Set category button to put them all in one
  category in one click (leave it empty to clear), instead of
  editing each file. New `POST /api/files/category-many`
  (`{"file_ids": [...], "category": "Study"}`) trims the
  category to the same 50-char cap as upload, counts duplicate
  ids once, rejects an empty selection (400), checks every id
  before changing anything (another user's file is 404 with
  no partial update), is metadata-only (blobs, versions and
  file passwords untouched), audit-logged once as
  "category_many" and pushed to other open tabs over live
  sync. Implemented in `backend/app/routes/files.py` and
  `frontend/src/Dashboard.jsx`. 259 checks total in
  `tests/run_tests.py`.

### v4.9.0 (pin/unpin selected)

- **Pin/unpin selected** — tick files in All files and use the
  new Pin selected / Unpin selected buttons to pin or unpin
  them all in one click, instead of one file at a time. New
  `POST /api/files/pin-many` (`{"file_ids": [...],
  "pinned": true|false}`) counts duplicate ids once, rejects
  an empty selection (400), checks every id before changing
  anything (another user's file is 404 with no partial
  update), is idempotent, audit-logged once as
  "pin_many"/"unpin_many" and pushed to other open tabs over
  live sync. Implemented in `backend/app/routes/files.py` and
  `frontend/src/Dashboard.jsx`. 248 checks total in
  `tests/run_tests.py`.

### v4.8.0 (pin a file)

- **Pin a file** — every file row in All files now has a Pin
  button (Unpin when pinned, with a 📌 marker by the name).
  Pinned files always stay at the top of All files, whatever
  sort is chosen; the chosen sort still orders the pinned group
  and the rest. New `POST /api/files/{file_id}/pin`
  (`{"pinned": true|false}`) is idempotent, owner-only (another
  user's file is 404), audit-logged as "pin"/"unpin" and pushed
  to other open tabs over live sync. Pins live in a new
  `file_pins` table (9 tables total, mirrored in
  `backend/sql/schema.sql`), so existing databases gain it
  automatically with no migration; deleting a file removes its
  pin. File metadata now carries a `pinned` flag. Implemented in
  `backend/app/core/database.py`, `backend/app/core/storage.py`,
  `backend/app/routes/files.py`, `frontend/src/files.jsx` and
  `frontend/src/Dashboard.jsx`. 237 checks total in
  `tests/run_tests.py`.

### v4.7.0 (rename a file)

- **Rename a file** — the Edit details panel in All files now has
  a Filename field above Label. Saving sends the new name in the
  same `PATCH /api/files/{file_id}` request; only the stored
  filename changes — the encrypted blobs, every version and the
  file password are untouched, so the file opens exactly as
  before. The new name goes through the same sanitiser as an
  upload; an empty name is rejected (400) and a name another of
  your files already uses is rejected (409), because same-name
  uploads become new versions and two files sharing a name would
  make that ambiguous. A rename is written to the audit log as
  "rename", pushed to other open tabs over the live-sync
  WebSocket, and another user's file returns 404. Implemented in
  `backend/app/routes/files.py` (PATCH now accepts `filename`)
  and `frontend/src/files.jsx` (Filename field in Edit details).
  229 checks total in `tests/run_tests.py`.

### v4.6.0 (export file list as CSV)

- **Export list (.csv)** — All files now has an "Export list
  (.csv)" button. It downloads `vault-files.csv` from the new
  `GET /api/files/export.csv`: one row per file with filename,
  label, category, size in bytes, content type, current version,
  version count, browser-encrypted flag, created date and notes.
  Metadata only — no file contents, no passwords, no share
  tokens — so it is a safe inventory to keep outside the vault.
  Cells starting with `=`, `+`, `-` or `@` are prefixed with an
  apostrophe so a spreadsheet cannot run them as formulas. You
  only ever export your own files, unauthenticated requests are
  rejected, and the export is written to the audit log.
  Implemented in `backend/app/routes/files.py` (new export
  endpoint) and `frontend/src/Dashboard.jsx` (Export list
  button). 221 checks total in `tests/run_tests.py`.

### v4.5.0 (make a copy of a file)

- **Make a copy** — every file row in All files now has a "Make a
  copy" button. It sends `POST /api/files/{file_id}/duplicate`,
  which copies the encrypted blob of every version under a new
  file id, so the copy opens with the same file password as the
  original (browser-encrypted files stay browser-encrypted) and
  no password is needed to make it. The copy is named
  `name (copy).ext` — `(copy 2)`, `(copy 3)`... if that name is
  taken — and keeps the original's label, category, notes and
  current version; share links are not copied. The action is
  written to the audit log, pushed to other open tabs over the
  live-sync WebSocket, and another user's file returns 404 like
  every other file endpoint. Implemented in
  `backend/app/routes/files.py` (new duplicate endpoint) and
  `frontend/src/files.jsx` (Make a copy button). 216 checks
  total in `tests/run_tests.py`.

### v4.4.0 (download selected as one ZIP)

- **Download selected as ZIP** — tick one or more files in All
  files and "Download selected (.zip)" downloads them all as a
  single `vault-files.zip`. One file password is applied to every
  selected file (the normal case, since upload-many stores a whole
  batch under one password); each file is decrypted server-side
  and written into the ZIP under its original filename. A file
  that will not decrypt with that password, or whose blob is
  browser-encrypted, is skipped and named in the
  `X-Zip-Skipped` response header instead of failing the whole
  download; if nothing at all decrypts, the request is rejected.
  Another user's file makes the whole request 404, like every
  other file endpoint, and each included file is written to the
  audit log. Implemented in `backend/app/routes/files.py` (new
  `POST /api/files/download-zip` endpoint) and
  `frontend/src/Dashboard.jsx` (Download selected button in the
  bulk row). 208 checks total in `tests/run_tests.py`.

### v4.3.0 (edit file details)

- **Edit file details** — every file row in All files now has an
  "Edit details" button. It opens an inline panel prefilled with
  the file's current label, category and notes; "Save details"
  sends `PATCH /api/files/{file_id}` and only the fields sent are
  changed (same length caps as upload: label 100, category 50,
  notes 500). The change is written to the audit log and pushed
  to other open tabs over the live-sync WebSocket, and another
  user's file returns 404 just like every other file endpoint.
  Implemented in `backend/app/routes/files.py` (new PATCH
  endpoint) and `frontend/src/files.jsx` (Edit details panel).
  198 checks total in `tests/run_tests.py`.

### v4.2.0 (bulk delete in All files)

- **Bulk delete** — every row in All files now has a checkbox.
  Tick one or more files, or "Select all shown" to tick the whole
  filtered list, then "Delete selected (N)" deletes them all after
  a single confirmation, using the same secure-delete endpoint as
  the per-file Delete button. If a file fails to delete, an error
  line says how many failed and those files stay listed; the
  selection is cleared and the list refreshes. Implemented in
  `frontend/src/Dashboard.jsx` + `frontend/src/files.jsx`
  (checkbox + bulk row) and `frontend/styles/app.css`
  (`.bulkrow` / `.rowcheck`). 193 checks total in
  `tests/run_tests.py`.

### v4.1.0 (3D scene reframed + Telegram / Instagram polish)

- **Scene reframed from real screenshots** — the v4.0.0 door sat
  right behind the forms and its spokes showed through the
  panels. Now the hero door floats high above the auth card and
  the ambient door is a small dim wheel tucked at the far right
  edge, well clear of the dashboard column. The gold dust is
  soft round bokeh (radial-gradient sprite) instead of square
  confetti, and the exposure is pulled down so the gold never
  blows out to white. Implemented in `frontend/src/cinema.js`.
- **Telegram + Instagram design language** — same jet black +
  gold VAULT base, now with Telegram's clean minimal layout,
  pill buttons, soft rounding and blue focus rings / toggle
  switch, and Instagram's purple-pink-orange gradient accents,
  story-ring circles (shield mark, avatar, every file
  thumbnail) and feed-like file cards with bold clean type.
  Implemented in `frontend/styles/app.css` +
  `frontend/src/files.jsx`.
- **Small fixes** — inline SVG favicon (no more 404 for
  `/favicon.ico`); THREE.Clock replaced with THREE.Timer
  (Clock is deprecated in Three r187).
- **Same vault underneath** — login, WebAuthn passkey unlock,
  upload, search, sort, category filter, share links,
  versioning, settings and storage usage are all unchanged.
  192 checks total in `tests/run_tests.py`.

### v4.0.0 (3D cinematic redesign)

- **Cinematic 3D scene** — a rotating gold vault door (ring,
  spokes, hub, bolts) in a drifting gold-dust particle field,
  with cinematic lighting, fog and mouse parallax, plays behind
  the whole site (Three.js, bundled — no runtime CDN). Full
  "hero" mode on the login / register / 2FA pages, calm
  "ambient" mode inside the dashboard. Implemented in
  `frontend/src/cinema.js` + `frontend/src/CinemaCanvas.jsx`.
- **Glass panels, gold shimmer, vignette** — auth plate and
  dashboard panels are now glass over the scene, the VAULT
  title shimmers gold, views fade and rise in, and a soft
  vignette darkens the corners. Sticky glass top bar, glowing
  gold buttons, file rows warm up on hover.
- **Graceful fallback** — if a browser has no WebGL, the scene
  stays off and a gold radial gradient is the backdrop; every
  feature works exactly the same. Reduced-motion users get one
  still frame instead of animation. The scene pauses when its
  tab is hidden, so it never burns battery in the background.
- **Same vault underneath** — login, WebAuthn passkey unlock,
  upload, search, sort, category filter, share links,
  versioning, settings and storage usage are all unchanged.
  190 checks total in `tests/run_tests.py`.

### v3.3.0 (filter All files by category)

- **Category filter in All files** — a Category dropdown under the
  search box lists the distinct categories on your files (built from
  the files themselves, so it only ever shows categories you actually
  use), with "All categories" to clear it. It applies after the
  search filter and before the sort, so search, category and sort all
  work together, and the "N of M files match …" line and the
  no-match message say which category is active. Implemented in
  `frontend/src/Dashboard.jsx`, covered by a new check in
  `tests/run_tests.py` (187 checks total).
- **Custom domain re-filed** — is-a.dev denied the vault.is-a.dev
  claim (PR #64526, "Not Related to Software Development") on
  2026-12-09; it has been re-filed as PR #65054 with the live
  Render site as the preview, and the live-site line at the top of
  this README now says so.

### v3.2.0 (search finds files by label, category and notes)

- **Search now covers label, category and notes** — the All files
  search box used to match only the file name, so a file labelled
  "Passport scan" could not be found by typing "passport". It now
  matches the file name, label, category and notes (case-insensitive,
  part of any field), shows "N of M files match …" while you type,
  and says plainly when nothing matches instead of showing an empty
  list. No backend change was needed — the file list API already
  returns label, category and notes. Implemented in
  `frontend/src/Dashboard.jsx`, covered by a new check in
  `tests/run_tests.py` (186 checks total).
- **Environment fix (password-security-suite, again)** — the smoke
  test failed again on the system Python because the `cryptography`
  library is not installed there (`ModuleNotFoundError`, 3 failures
  + 1 error). The same fix was already made in v3.1.0, but the
  install did not survive — the system Python has no `cryptography`
  again. This time the dependencies were installed into a persistent
  virtual environment at `~/workspace/.venvs/filevault` (the
  workspace survives VM replacements), and the tests are run from
  there; the smoke test now passes (11 tests, 1 pre-existing skip
  for Flask not being installed). No code change was needed in the
  suite itself.

### v3.1.0 (sort your files in All files)

- **Sort control in All files** — a Sort dropdown under the
  search box orders the list by newest first (default), oldest
  first, name A–Z, name Z–A, largest first or smallest first.
  Sorting applies after the search filter, so it works together
  with searching by name. Implemented in
  `frontend/src/Dashboard.jsx`, covered by a new check in
  `tests/run_tests.py` (185 checks total).
- **Environment fix (password-security-suite)** — the smoke test
  failed on a fresh system Python because the `cryptography`
  library was not installed there (`ModuleNotFoundError`), so
  `python3 smoke_test.py` exited with 3 failures + 1 error.
  Installed `cryptography` for the system Python; the smoke test
  now passes as documented (11 tests, 1 pre-existing skip for
  Flask not being installed). No code change was needed in the
  suite itself.

### v3.0.0 (full React frontend + biometric unlock + R2 storage)

- **Full React frontend** — the minimal static frontend
  (`frontend/app.js`) is replaced by a React 19 app
  (`frontend/src/`, JSX components for login / register / 2FA /
  dashboard / settings), built with esbuild into
  `frontend/dist/bundle.js` by `frontend/build.sh`. The built
  bundle is checked into the repo and served by the same FastAPI
  backend — no separate server, no Node runtime in production.
  Same jet black + gold armor look (VAULT full caps centred, gold
  shield, gold accent #c9a227, 48px controls, one grid) and every
  v2.5.0/v2.6.0 feature still works: register/login, JWT, optional
  2FA, change password/username, profile photo, appearance
  customization, multi-file drag-and-drop upload, file list /
  download / delete, versions, share links, audit log, live sync.
  File rows now open download / versions / share inline instead
  of browser prompts.
- **Browser biometric unlock (WebAuthn passkeys)** — after login,
  register a fingerprint / Face ID credential in Settings →
  Security; on the login page "Unlock with fingerprint / Face ID"
  signs in with it instead of a password. Password login always
  works, and the option hides itself when the device or browser
  has no WebAuthn support — never a lockout. Server-side
  verification (challenges, origin, RP id, signatures, counter
  clone detection) in `backend/app/core/webauthn.py`, public keys
  in the new `webauthn_credentials` table (8 tables in
  `backend/sql/schema.sql`). 2FA still works alongside passkeys:
  passkey first, then the TOTP code. Tested end-to-end with real
  P-256 credentials (signed assertions) in the test suite — not
  yet tested on a real device or browser.
- **Cloudflare R2 storage (optional)** — set
  `FILEVAULT_R2_ENDPOINT`, `FILEVAULT_R2_BUCKET`,
  `FILEVAULT_R2_ACCESS_KEY_ID` and
  `FILEVAULT_R2_SECRET_ACCESS_KEY` and new file blobs go to R2
  (already AES-256-GCM encrypted, via a standard-library SigV4
  S3 client — no boto3). Without them, blobs stay on local disk,
  and blobs already on disk stay readable after R2 is switched
  on. Verified against a fake S3 server in the test suite — not
  yet connected to a real R2 bucket.
- **Tests:** `tests/run_tests.py` now has **184 checks, all passing**
  (was 149 in v2.6.0): React bundle served and mounted, passkey
  register/login with real signatures (bad signatures, replayed
  challenges, unknown credentials and removal all rejected;
  passkey + 2FA flow), R2 upload/download against a fake S3
  server plus the local-disk fallback, and all v2.5.0/v2.6.0
  behaviours still held (no human check, freed username
  re-register).

### v2.6.0 (storage usage indicator)

- **Storage usage** — new `GET /api/files/usage` endpoint
  reports, for the logged-in user only: file count, bytes used
  by current versions, total versions, bytes used by all
  versions, and a per-category breakdown. Unauthenticated
  requests are rejected (401).
- **All files panel** — shows a "Storage: N files · X KB"
  line under the search box, so you can see at a glance how
  much space your vault uses, including old versions.
- **Tests:** `tests/run_tests.py` now has **149 checks, all passing**
  (was 145 in v2.5.0): unauthenticated usage rejected, usage
  counts after versioning, per-user isolation (bob sees 0 files).

### v2.5.0 (human check + username lock removed, permanent storage ready)

- **Human check removed completely** — no "Are you human?" box,
  no challenge endpoint, no captcha of any kind.
  Register and login work with username + password only, even
  after failed logins (rate limiting and the in-app firewall
  still apply).
- **Username lock removed** — a username only has to be unique
  among live accounts now. Change your name and the old one
  becomes free: it can be registered again or changed back to.
  (This reverses the v2.3.0 one-way rule — Nahshal asked for it
  so he can take `nahshal` and `anm` again.)
- **Permanent storage ready** — accounts, files, shares and audit
  records all live in the database (SQLite by default, Postgres
  via `FILEVAULT_DATABASE_URL`). On Render free, set a real
  Postgres URL or accounts are lost on redeploy — the local disk
  is temporary. File blobs still live on disk under
  `storage/files/`.
- **Tests:** `tests/run_tests.py` now has **145 checks, all passing**
  (was 137 in v2.4.0).

### v2.4.0 (jet black + gold armor redesign — Look A)

- **VAULT armor look** — brand is VAULT in full caps, centred, with
  a gold shield mark on the login page and in the top bar. Jet black
  (#000 / #0a0a0a) + gold (#c9a227) is the default look; blue is no
  longer the default accent (still a choice in Customize).
- **Armor feel** — matte black plates with a gold top rule, gold
  filled Log in button, outlined Register button, shield motif.
- **Precision alignment** — one grid and one spacing scale
  (8/12/16/24/32px): inputs, buttons and selects are the same
  height (48px) and width on their line, panels line up edge to
  edge, VAULT is exactly centred (letter-spacing compensated),
  top bar items are vertically centred.
- **Defaults changed** — theme dark, accent gold #c9a227, app name
  VAULT, welcome "Armored vault — your files, locked down."
  (server and frontend defaults both changed; a saved custom look
  is still respected).
- Same multi-page structure and all features unchanged; tests now
  check the gold look, the shield and the alignment tokens.

### v2.3.1 (SQL schema + shell scripts + README fixes)

- **Real SQL schema** — `backend/sql/schema.sql` has `CREATE TABLE
  IF NOT EXISTS` for all 7 tables (users, files, file_versions,
  share_links, audit_log, appearance_settings, user_avatars),
  matching `backend/app/core/database.py` exactly.
  Verified: a fresh SQLite database built from the file has the
  identical schema text, columns and foreign keys as the tables
  SQLAlchemy creates. This is why SQL now shows in the repo's
  GitHub languages.
- **Shell scripts** — `scripts/start.sh` (checks Python, creates
  `.venv` if needed, installs dependencies, starts the server;
  `FILEVAULT_PORT` overrides the port, `--check` sets up only)
  and `scripts/test.sh` (sets up `.venv` if needed, runs
  `tests/run_tests.py`, passes its exit code through). Both work
  from any directory and have no hardcoded paths. This is why
  Shell now shows in the repo's GitHub languages.
- **Live site line fixed** — the README now lists BOTH addresses:
  the working Render URL (`filevault-am8t.onrender.com`, the one
  that actually opens FileVault right now) and the custom domain
  (`vault.is-a.dev`, clearly marked as NOT live yet — its claim,
  PR #64526, is still pending maintainer review).
- **README reviewed line by line and fixed** — the stale "there is
  no username-change endpoint" claim (wrong since v2.3.0), the
  broken test command (the old steps did `cd backend`, so
  `python3 tests/run_tests.py` failed), the install steps failing
  on Windows Command Prompt (Linux `#` comments, `source` and
  `python3` do not work in CMD — Step 3 is now split into a
  Linux/macOS block and a Windows CMD block, with a Windows form
  for the production JWT secret too), the incomplete Project
  Structure tree, the Architecture diagram listing only 5 of the
  7 tables, the wrong "Settings → Security" path (it is
  "Two-factor authentication"), the 72-hour share expiry stated
  as the API default (it is the app's default; the API leaves a
  link open-ended unless `expires_in_hours` is passed), "Viewing
  Files" / "Recent Activity" sitting under Customization instead
  of Usage Guide, and the "Forward Secrecy" wording (it is a
  unique salt per file, not forward secrecy).
- **Tests:** `tests/run_tests.py` now has **133 checks, all passing**
  (was 128 in v2.3.0) — 5 new checks for the SQL schema and the
  shell scripts. The stale hardcoded `/tmp/fv22-venv` path in the
  tests is gone; the suite now uses the Python running it.

### v2.3.0 (minimal multi-page redesign + menu + Settings + username change + profile photo)

- Fixed Table of Contents links — every TOC entry now jumps to its section (the emoji in section headings was making GitHub generate different anchors, so explicit anchors were added).

- **Minimal multi-page design** — the site opens on a plain login
  page (app name, username, password, Log in / Register, nothing
  else). Register is its own page; after registering you return to
  the login page. 2FA has its own minimal screen. The dashboard has
  numbered sections (01 Upload, 02 Recently added, 03 All files,
  04 Settings) with big bold type, lots of empty space and one
  accent. No gradients, no shadows, no emoji in the UI.
- **Dark by default** — black backgrounds, light text, the accent
  readable on black. The light theme stays as an option in
  Settings, but dark is the polished first look.
- **Menu** — one button in the top corner opens Customize,
  Recently added files, All files, Upload, Settings and Log out.
  The main screen stays clean; the menu is how you move around.
  "Recently added files" drops down over the main page and closing
  it returns to the upload view.
- **Settings is a page** — Account (profile photo, change username,
  change password), Customize (theme, accent, app name, welcome
  message, density), Two-factor authentication (optional 2FA),
  Recent activity.
- **Profile photo** — `POST /api/settings/avatar` uploads an image
  (PNG, JPEG, GIF or WebP, max 2 MB, magic bytes checked);
  `GET /api/settings/avatar` fetches it. Shown as a small round
  avatar in the top bar and in Settings, and it stays after
  re-login.
- **Change username** — `POST /api/auth/change-username`
  needs the account password and returns a fresh JWT. The new name
  must be free among live accounts. Files, shares, audit log,
  appearance and avatar all move to the new name. (v2.5.0 removed
  the one-way lock: a freed name can be registered again or
  changed back to.)
- **Tests:** `tests/run_tests.py` now has **128 checks, all passing**
  (was 113 in v2.2.0).

### v2.2.0 (optional 2FA + customizable website + account rules + bot check + unlimited uploads + firewall)

- **2FA is now explicitly optional and off by default** — login
  with 2FA off is just password → JWT. With 2FA on, password →
  5-minute challenge token → TOTP/backup code → JWT. New
  `GET /api/auth/2fa/status`; disable with password **or** a TOTP
  code; backup codes are wiped on disable.
- **Fully customizable website** — theme (dark / light / system),
  accent colour (6 presets + custom picker), app name, welcome
  message, layout density (comfortable / compact), reset to
  defaults. Saved per user (`GET` / `PUT /api/settings/appearance`)
  and in the browser; the whole site runs on CSS variables. The
  default look is the same jet black + gold VAULT look.
- **Username rules** — 3–30 chars, letters/numbers/underscore/dot
  only, no spaces; trimmed + lowercased, so `Nahshal` == `nahshal`;
  unique (case-insensitive). `GET /api/auth/username-available`
  checks live while typing. No username-change endpoint existed
  yet in v2.2.0 (one was added in v2.3.0).
- **Password rules** — 8+ chars, a letter, a number, a special
  character; each failed rule gets its own message. Enforced at
  registration and at password change. Both forms show a live
  checklist that ticks off as you type.
- **Uploads: any file type, unlimited count** — no extension/MIME
  whitelist and no per-user file-count cap anywhere in the code
  (audited). **Per-file size limit is now 1 GB by default**
  (`FILEVAULT_MAX_UPLOAD_MB`, default 1024, configurable).
- **Multi-file upload** — pick or drop many files at once (mixed
  types in one drop), queue with name/size/type + remove buttons,
  one "Upload all" (`POST /api/files/upload-many`), per-file
  done/failed — one bad file never stops the others. The single-file
  endpoint still works as before.
- **In-app firewall** — IP blocklist; auto-block for 1 hour after
  20 failed logins or 50 rate-limit hits in 10 minutes; blocked IPs
  get `403` and the attempt is logged to the audit log;
  `FILEVAULT_BLOCKED_IPS` deny list and `FILEVAULT_ALLOWED_IPS`
  allow list (in-memory per process — multi-worker needs a
  proxy-level firewall).
- **Tests:** `tests/run_tests.py` now has **113 checks, all passing**
  (was 65 in v2.1.0).

### v2.1.0 (backend hardening)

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
  default 1024 MB = 1 GB per file); oversized uploads get `413`, empty uploads `400`.
- **Client-side encryption is now the DEFAULT** — the upload box is
  ticked by default, so the server never sees plain files unless
  the user unticks it. Server-side encryption stays as fallback.
- **Optional Postgres** — set `FILEVAULT_DATABASE_URL` to a
  `postgres://` URL (needs `psycopg`); SQLite stays the default.
- **SECURITY.md** — threat model, what is and is not protected,
  and how to report a vulnerability.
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
- Backend skeleton (`backend/app/main.py`) only — routes and frontend were missing.

---

<a id="future-enhancements"></a>

## 🚀 Future Enhancements

- [x] User authentication (JWT) — **done in v1.1.0**
- [x] Database integration — **done in v2.0.0**
- [x] File sharing with password links — **done in v2.0.0**
- [x] Two-factor authentication — **done in v2.0.0**
- [x] File versioning — **done in v2.0.0**
- [x] Real-time sync — **done in v2.0.0**
- [x] Full React frontend (replacing the minimal web frontend) — **done in v3.0.0**
- [x] Biometric unlock (fingerprint / Face ID) in the browser, with password fallback — **done in v3.0.0**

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
