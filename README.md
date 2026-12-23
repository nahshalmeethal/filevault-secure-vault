# 🔐 FileVault — Secure File Vault

> Your files, encrypted before they are saved. A jet-black-and-gold
> web vault with AES-256-GCM encryption, browser-side encryption by
> default, fingerprint / Face ID unlock, password-protected share
> links, file versions and live sync — a website, nothing to install.

**Version: v5.0.3** · MIT License

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-green)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61dafb)](https://react.dev)
[![Version](https://img.shields.io/badge/Version-v5.0.3-brightgreen)](README.md)
[![Tests](https://img.shields.io/badge/Tests-289%2F289-brightgreen)](tests/run_tests.py)

🌐 **Live site:** [https://filevault-am8t.onrender.com](https://filevault-am8t.onrender.com)
— the live site currently runs **v4.8.0**. This repository is
**v5.0.3**; the live site moves to v5.0.3 at the next redeploy.

> The custom domain `vault.is-a.dev` is **not live yet** — its claim
> was denied by is-a.dev and an appeal is pending. Use the Render
> link above; it is the one that opens FileVault today.

---

## 📋 Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Security Design](#security-design)
- [Installation](#installation)
- [How It Works](#how-it-works)
- [Usage](#usage)
- [API](#api)
- [Project Structure](#project-structure)
- [Changelog](#changelog)
- [Future Enhancements](#future-enhancements)
- [License](#license)
- [Author](#author)

---

<a id="about"></a>

## 🎯 About

**FileVault** is a personal cybersecurity project by Nahshal: a
secure place to store files where every file is encrypted before it
is saved — and only someone with the file password can open it again.

Version 5.0.0 reimagines the whole app as one combined product:

- 🏠 **Home** — vault stats, storage by category, pinned and recent files
- 🗂️ **Files** — search, filter, sort, grid/list, one selection toolbar
- ⬆️ **Upload** — drag and drop many files at once
- 🔗 **Shared** — every share link you made, in one place
- 🕘 **Activity** — your full audit log, filterable
- ⚙️ **Settings** — profile, appearance and security, grouped in cards
- ℹ️ **About** — everything the app does, explained inside the app

The landing page tells the same story before you even sign in:
what FileVault is, all 14 feature groups, how the security works,
and its honest limits. Nothing about the app is hidden.

### Why FileVault?

- 🔒 Files are encrypted **in your browser** by default — the server
  only ever stores ciphertext
- 🛡️ Industry-standard AES-256-GCM authenticated encryption
- 👆 Unlock with fingerprint / Face ID (WebAuthn passkeys), with
  password login always available
- 🔗 Share any file with a password-protected link — no account
  needed for the person receiving it
- 🕘 Old versions are kept and can be restored
- ⚡ Changes appear in your other open tabs instantly (live sync)
- 🌐 Website only — runs in the browser, nothing to install

---

<a id="features"></a>

## ✨ Features

### 🔐 Security

- **AES-256-GCM encryption** for every file, with a fresh random
  salt and nonce per file
- **Browser encryption by default** — files are encrypted on your
  device before upload; the server never sees the plain file or
  your file password
- **PBKDF2-HMAC-SHA256** key derivation from your file password
- **JWT login** with strong password rules and unique usernames
- **Optional TOTP two-factor auth** (authenticator app), off by
  default, turned on in Settings
- **Fingerprint / Face ID unlock** via WebAuthn passkeys
- **IP firewall** — repeated failed logins get blocked automatically
- **Rate limiting** on login, register and share endpoints
- **Security headers** (CSP, HSTS, frame and sniffing protection)
- **Audit log** — uploads, downloads, shares, logins and more,
  recorded per account; export it as a CSV from the Activity view

### 🗂️ Files

- Upload **any file type**, up to **1 GB per file**, unlimited count
- **Multi drag-and-drop** upload with per-file progress
- **Search** by name, description, category and tags
- **Category filter** and **six sort orders** (newest, oldest,
  name A–Z / Z–A, largest, smallest)
- **Grid or list view**, remembered on your device
- **Pin** important files; pinned files also show on Home
- **Rename** and **edit details** (description, category, tags)
- **Make a copy** of a file, or copies of many files at once
- **File versioning** — upload a new version under the same name;
  download or restore any old version
- **Storage usage** — file count, current size, all-versions size
  and a per-category breakdown
- **Vault insights** on Home — your largest file, how many files
  still have no category or label, browser-encrypted count,
  old-version storage and active share links

### ✅ Selection toolbar (one place for bulk actions)

Select files with the checkboxes and one toolbar appears:

- 📌 Pin selected / unpin selected
- 🏷️ Set category for selected
- 🏷️ Set label for selected
- 📄 Make copies of selected
- 🗜️ Download selected as one ZIP
- 🗑️ Delete selected (with a clear confirm dialog)

Plus **Export list (.csv)** in the Files header for a spreadsheet
of your vault.

### 🔗 Sharing

- Create a **password-protected share link** for any file
- Choose an **expiry** (never, 1 hour, 1 day, 7 days, 30 days)
- The receiver needs only the link + share password — no account
- **Shared view** lists every link you made: file, status
  (active / revoked / expired), downloads, expiry — copy or
  revoke any of them
- Revoking a link stops it working immediately

### 🎨 Experience

- Jet black + gold design, big bold VAULT identity, cinematic 3D
  vault door on the landing page (skipped automatically for
  reduced-motion / data-saver)
- Sidebar on desktop, bottom tab bar on mobile — fully responsive
- Toasts for every result; in-app dialogs instead of browser
  popups; clear empty and loading states everywhere
- **Appearance settings** — accent colour, background, density and
  more, saved to your account
- **Profile photo** and **username change** in Settings
- Keyboard focus rings, labels and large touch targets

---

<a id="tech-stack"></a>

## 🛠️ Tech Stack

### Backend

| Technology | Used for |
|---|---|
| Python 3.10+ | Language |
| FastAPI | API + serving the website |
| Uvicorn | ASGI server |
| SQLAlchemy | Database layer (SQLite default, Postgres optional) |
| cryptography | AES-256-GCM, PBKDF2 |
| PyJWT | Login tokens |
| pyotp + qrcode | TOTP two-factor auth |
| python-multipart | File uploads |

### Frontend

| Technology | Used for |
|---|---|
| React 19 | The whole web app (`frontend/src/`) |
| esbuild | Builds one bundle: `frontend/dist/bundle.js` |
| Web Crypto API | Browser-side AES-256-GCM encryption |
| WebAuthn API | Fingerprint / Face ID passkeys |
| Three.js | Cinematic 3D vault door (landing page) |
| WebSocket | Live sync between open tabs |

The built bundle is checked into the repo and served by the same
FastAPI process — **no Node.js needed in production**.

### Storage

- **Accounts, files metadata, shares, audit log** — database
  (SQLite by default; Postgres when `FILEVAULT_DATABASE_URL` is set)
- **Encrypted file blobs** — local disk by default, or
  S3-compatible object storage (Cloudflare R2 / Supabase) when the
  `FILEVAULT_R2_*` variables are set. Blobs are already encrypted
  before they reach storage either way.

---

<a id="architecture"></a>

## 🏗️ Architecture

```
┌──────────────────────────── Browser ────────────────────────────┐
│  React app (one shell: Home / Files / Upload / Shared /         │
│  Activity / Settings / About)                                   │
│                                                                 │
│  Web Crypto: encrypt file ──► ciphertext only leaves device     │
│  WebAuthn: fingerprint / Face ID unlock                         │
│  WebSocket: live sync                                           │
└──────────────────────────────┬──────────────────────────────────┘
                               │ HTTPS + JWT
┌──────────────────────────────▼──────────────────────────────────┐
│  FastAPI (one process serves API + website)                     │
│                                                                 │
│  routes/   auth · files · shares · settings · webauthn          │
│  core/     crypto · storage · database · firewall ·             │
│            rate limiting · security headers · sync              │
│                                                                 │
│  Database (SQLite / Postgres)     Encrypted blobs               │
│  accounts · metadata · shares     local disk or R2 / Supabase   │
│  audit log · appearance           (ciphertext only)             │
└─────────────────────────────────────────────────────────────────┘
```

One process, one port. The frontend is a static bundle; every
feature talks to the same `/api` the tests exercise.

---

<a id="security-design"></a>

## 🔐 Security Design

### Encryption workflow

1. You pick a file and set a **file password**.
2. In your browser, a key is derived from that password with
   **PBKDF2-HMAC-SHA256** and a fresh random salt.
3. The file is encrypted with **AES-256-GCM** (fresh random nonce).
   GCM also authenticates the data — tampering is detected.
4. Only the ciphertext is uploaded. The server stores it as-is.
5. To download, the ciphertext comes back and your browser
   decrypts it with the file password you type. A wrong password
   fails cleanly — nothing is revealed.

Server-side encryption is still supported for API uploads that do
not pre-encrypt, using the same AES-256-GCM + PBKDF2 scheme.

### Accounts

- Passwords are hashed, never stored in plain text
- Login returns a short-lived **JWT**; every file endpoint checks
  that the file belongs to the logged-in user
- **TOTP 2FA** is optional and off by default; when on, login
  needs the 6-digit authenticator code too
- **Passkeys (WebAuthn)** can unlock the vault on devices that
  support fingerprint / Face ID; password login always works
- No captcha, no human-verification step — rate limiting and the
  firewall handle abuse instead

### Firewall & hardening

- Repeated failed logins from an IP get it **temporarily blocked**
- Auth and share endpoints are **rate limited** per minute
- **Security headers** on every response (CSP, HSTS,
  `X-Frame-Options`, `X-Content-Type-Options`, referrer policy)
- Upload size limit (1 GB default), CORS locked to allowed origins
- In production, the server refuses to start without a real
  `FILEVAULT_JWT_SECRET`

### Share links

- Each link has its own random token and its **own password**
- Optional expiry; download count is tracked
- Revoke any link at any time from the Shared view or the file's
  Share tab — it stops working immediately

### ⚠️ Honest limits

- **Forgotten file password = file cannot be recovered.** That is
  the point of real encryption — there is no back door and no reset.
- This is a personal project. It uses standard, well-reviewed
  algorithms, but it has **not had a professional security audit**.
- Passkey and firewall state is held per server process; a
  multi-instance deployment would need shared state.
- The free live host sleeps when idle, so the first open can be slow.

---

<a id="installation"></a>

## 📥 Installation

### Prerequisites

- Python 3.10 or newer
- Node.js 18+ **only** if you want to rebuild the frontend

### Step 1: Clone

```bash
git clone https://github.com/nahshalmeethal/filevault-secure-vault.git
cd filevault-secure-vault
```

### Step 2: Start (quick way)

```bash
scripts/start.sh
```

This creates a virtual environment, installs dependencies and
starts the server.

### Step 3: Start (manual way)

```bash
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r backend/requirements.txt
uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
```

### Step 4: Open the app

Open <http://127.0.0.1:8000> — the website is served by the backend
itself. The React bundle is already built and checked in, so there
is no frontend build step to run it.

- API docs: <http://127.0.0.1:8000/docs>
- Health check: <http://127.0.0.1:8000/api/health>

To change the frontend, edit `frontend/src/` and rebuild with
`frontend/build.sh` (needs Node 18+).

### Step 5: Environment variables (optional)

Copy `.env.example` to `.env` and edit it. Every setting is
documented there. The important ones:

| Variable | What it does |
|---|---|
| `FILEVAULT_ENV` | `production` turns on strict checks |
| `FILEVAULT_JWT_SECRET` | Secret for login tokens (required in production) |
| `FILEVAULT_DATABASE_URL` | Postgres URL; empty = local SQLite |
| `FILEVAULT_STORAGE` | Where encrypted blobs live on disk |
| `FILEVAULT_R2_ENDPOINT` / `_BUCKET` / `_ACCESS_KEY_ID` / `_SECRET_ACCESS_KEY` | S3-compatible blob storage (R2 / Supabase) |
| `FILEVAULT_MAX_UPLOAD_MB` | Per-file upload limit (default 1024) |
| `FILEVAULT_ALLOWED_ORIGINS` | CORS origins |
| `FILEVAULT_ALLOWED_IPS` / `FILEVAULT_BLOCKED_IPS` | Firewall allow / block lists |
| `FILEVAULT_RATE_LIMIT_AUTH_PER_MINUTE` | Login/register rate limit |
| `FILEVAULT_RATE_LIMIT_SHARE_PER_MINUTE` | Share download rate limit |

### Step 6: Run the tests

```bash
scripts/test.sh
# or: python3 tests/run_tests.py
```

The suite starts a test server and checks auth, 2FA, passkeys,
upload/download, browser encryption, sharing, versioning, bulk
actions, live sync and hardening. **v5.0.0: 273/273 checks pass.**

---

<a id="how-it-works"></a>

## ⚙️ How It Works

### 1. Register & log in

Pick a username and a strong password. No email, no captcha.
Optionally add TOTP 2FA and a fingerprint / Face ID passkey later
in Settings → Security.

### 2. Upload a file

Drag files onto the Upload view (or click to browse), set a file
password, and upload. Encryption happens in your browser first —
watch the per-file progress, then find the file in Files and Home.

### 3. Download a file

Open the file, type its file password, download. Your browser
decrypts it locally. Wrong password = clean error, no partial file.

### 4. Share a file

Open the file → Share tab → set a share password and expiry →
create the link → copy and send it. Manage or revoke it any time
in the Shared view.

### 5. Versions

Upload a file with the same name to add a new version. The file's
Versions tab lists every version — download or restore any of them.

### 6. Delete

Delete from the file's danger zone, or select many files and use
Delete selected. Deletion is permanent and removes all versions
and share links for the file.

---

<a id="usage"></a>

## 📖 Usage

Everything is in one app shell — sidebar on desktop, bottom tab
bar on mobile:

| View | What you do there |
|---|---|
| 🏠 **Home** | See vault stats, storage by category, pinned and recent files; quick actions |
| 🗂️ **Files** | Search, filter by category, sort six ways, grid/list toggle, select files for bulk actions, export CSV |
| ⬆️ **Upload** | Drag-and-drop many files, set category/tags/file password |
| 🔗 **Shared** | Every share link: status, downloads, expiry; copy or revoke |
| 🕘 **Activity** | Full audit log with filters (uploads, downloads, shares, logins…) |
| ⚙️ **Settings** | Profile (photo, username, password), Appearance, Security (2FA, passkeys) |
| ℹ️ **About** | What FileVault is, every feature, and how the security works |

**File detail drawer** — click any file for one place that does
everything: download, pin/unpin, make a copy, edit details
(name, description, category, tags), Versions tab, Share tab,
and secure delete in the danger zone.

**Selection toolbar** — tick files in Files and one floating
toolbar offers pin/unpin, set category, make copies, download
ZIP, delete, and clear selection. No hunting through menus.

**Settings → Security**

- 🔑 Change password
- 📱 Two-factor auth: scan the QR code with an authenticator app,
  confirm with a 6-digit code; disable any time with your password
- 👆 Fingerprint / Face ID: register a passkey on this device,
  then use "Unlock with fingerprint / Face ID" on the login page

**Settings → Appearance** — accent colour, background style,
density and more. Saved to your account, applied everywhere.
Reset returns to the jet black + gold default.

---

<a id="api"></a>

## 📚 API

Base URL: the same origin as the website, e.g.
`https://filevault-am8t.onrender.com`. Interactive docs at `/docs`.
All `/api/files/*` and settings endpoints need
`Authorization: Bearer <JWT>` from login.

### Auth

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Log in, get JWT (or 2FA challenge) |
| POST | `/api/auth/login/2fa` | Finish login with TOTP code |
| GET | `/api/auth/me` | Current user |
| GET | `/api/auth/username-available` | Check a username is free |
| POST | `/api/auth/change-password` | Change account password |
| POST | `/api/auth/change-username` | Change username |
| POST | `/api/auth/2fa/setup` | Start TOTP setup (QR + secret) |
| POST | `/api/auth/2fa/enable` | Confirm and enable 2FA |
| POST | `/api/auth/2fa/disable` | Disable 2FA |
| GET | `/api/auth/2fa/status` | Is 2FA on? |
| POST | `/api/auth/avatar` | Upload profile photo |
| GET | `/api/auth/avatar` | Get profile photo |
| GET | `/api/auth/audit` | Your audit log |

### Passkeys (WebAuthn)

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/auth/webauthn/register/options` | Start passkey registration |
| POST | `/api/auth/webauthn/register/verify` | Finish passkey registration |
| POST | `/api/auth/webauthn/login/options` | Start passkey unlock |
| POST | `/api/auth/webauthn/login/verify` | Finish passkey unlock, get JWT |
| GET | `/api/auth/webauthn/credentials` | List your passkeys |
| DELETE | `/api/auth/webauthn/credentials/{id}` | Remove a passkey |

### Files

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/files` | List your files (search/sort/filter params) |
| POST | `/api/files/upload` | Upload one file |
| POST | `/api/files/upload-many` | Upload many files |
| GET | `/api/files/{id}` | One file's details |
| PATCH | `/api/files/{id}` | Rename / edit details / category / tags |
| DELETE | `/api/files/{id}` | Delete file, all versions and shares |
| POST | `/api/files/{id}/download` | Download (file password) |
| POST | `/api/files/{id}/pin` | Pin / unpin one file |
| POST | `/api/files/pin-many` | Pin / unpin selected |
| POST | `/api/files/category-many` | Set category for selected |
| POST | `/api/files/label-many` | Set label for selected |
| POST | `/api/files/{id}/duplicate` | Make a copy |
| POST | `/api/files/duplicate-many` | Make copies of selected |
| POST | `/api/files/download-zip` | Download selected as ZIP |
| GET | `/api/files/export.csv` | Export file list as CSV |
| GET | `/api/files/audit.csv` | Export activity log as CSV |
| GET | `/api/files/usage` | Storage usage + per-category breakdown |
| GET | `/api/files/insights` | Vault insights (largest file, unorganised counts, old-version storage, active shares) |
| GET | `/api/files/{id}/versions` | List versions |
| POST | `/api/files/{id}/versions/{v}/download` | Download a version |
| POST | `/api/files/{id}/versions/{v}/restore` | Restore a version |

### Sharing

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/api/files/{id}/share` | Create share link (password + expiry) |
| GET | `/api/files/{id}/shares` | Share links for one file |
| GET | `/api/files/shares` | All your share links (Shared view) |
| DELETE | `/api/files/{id}/shares/{token}` | Revoke a share link |
| GET | `/s/{token}` | Public share page (no login) |
| POST | `/s/{token}/download` | Public download with share password |

### Settings, sync, health

| Method | Endpoint | What it does |
|---|---|---|
| GET | `/api/settings/appearance` | Your appearance settings |
| PUT | `/api/settings/appearance` | Save appearance settings |
| WS | `/ws` | Live sync events for open tabs |
| GET | `/api/health` | Health + version + storage backend |

---

<a id="project-structure"></a>

## 📁 Project Structure

```
filevault-secure-vault/
├── backend/
│   ├── requirements.txt
│   └── app/
│       ├── main.py            # FastAPI entry point, serves the site
│       ├── routes/
│       │   ├── auth.py        # register, login, 2FA, profile, audit
│       │   ├── files.py       # upload, download, bulk actions, versions
│       │   ├── shares.py      # share links + public share page
│       │   ├── settings.py    # appearance
│       │   └── webauthn.py    # fingerprint / Face ID passkeys
│       └── core/
│           ├── crypto.py      # AES-256-GCM + PBKDF2
│           ├── storage.py     # file/share/audit storage logic
│           ├── database.py    # SQLAlchemy models (SQLite/Postgres)
│           ├── blobstore.py   # local disk or R2/Supabase blobs
│           ├── security.py    # passwords, JWT
│           ├── firewall.py    # IP blocking
│           ├── ratelimit.py   # per-minute limits
│           ├── headers.py     # security headers
│           ├── sync.py        # WebSocket live sync
│           └── webauthn.py    # passkey verification
├── frontend/
│   ├── build.sh               # rebuild the bundle (Node 18+)
│   ├── src/
│   │   ├── App.jsx            # landing, auth, app shell, navigation
│   │   ├── Dashboard.jsx      # Home / Files / Upload / Shared /
│   │   │                      # Activity / About + file drawer
│   │   ├── settings.jsx       # profile, appearance, security cards
│   │   ├── files.jsx          # file cards, rows, selection toolbar
│   │   ├── api.js             # API client
│   │   ├── crypto.js          # browser AES-256-GCM
│   │   ├── webauthn.js        # passkey browser calls
│   │   └── CinemaCanvas.jsx   # 3D vault door (landing)
│   └── dist/
│       └── bundle.js          # built bundle, checked in, served as-is
├── tests/
│   └── run_tests.py           # full check suite (273 checks)
├── scripts/
│   ├── start.sh               # create venv, install, run
│   └── test.sh                # run the test suite
├── .env.example               # every setting, documented
├── Dockerfile
├── LICENSE                    # MIT
└── README.md
```

---

## 📝 Changelog

### v5.0.3 (vault insights)

- **Vault insights** — new section on Home shows your largest
  file, how many files still have no category or label, how
  many were encrypted in your browser, how much space old
  versions use, and how many share links are active. New
  owner-scoped `GET /api/files/insights`: metadata only (no
  file contents or passwords), another user's files never
  appear, unauthenticated requests are rejected. Implemented
  in `backend/app/core/storage.py`,
  `backend/app/routes/files.py` and
  `frontend/src/Dashboard.jsx`. Daily check before the change:
  FileVault 284/284 and Password Security Suite 12/12 clean,
  no errors found. 289 checks total in `tests/run_tests.py`.

### v5.0.2 (set label for selected)

- **Set label** — new button in the selection toolbar puts one
  label on every ticked file at once (empty clears it), so a
  batch can be tagged without editing each file. New
  `POST /api/files/label-many`: same 100-char cap as upload/edit,
  duplicate ids counted once, empty selection is 400, another
  user's file is 404 with no partial update, unauthenticated
  requests are rejected, and the change is audit-logged once as
  `label_many` and pushed over live sync. Metadata only — blobs,
  versions and file passwords are untouched. Implemented in
  `backend/app/routes/files.py` and `frontend/src/Dashboard.jsx`.
  Daily check before the change: FileVault 278/278 and Password
  Security Suite 12/12 clean, no errors found. 284 checks total
  in `tests/run_tests.py`.

### v5.0.1 (export activity log as CSV)

- **Export activity (.csv)** — new button in the Activity view
  downloads your audit log as `vault-activity.csv` (timestamp,
  action, file id, detail; newest first, up to 1,000 entries —
  more than the Activity view shows). New owner-scoped
  `GET /api/files/audit.csv`: another user's activity never
  appears, spreadsheet-formula cells are escaped like the file
  list export, unauthenticated requests are rejected, and the
  export itself is audit-logged as `export_audit_csv`.
  Implemented in `backend/app/routes/files.py` and
  `frontend/src/Dashboard.jsx`. Daily check before the change:
  FileVault 273/273 and Password Security Suite 12/12 clean, no
  errors found. 278 checks total in `tests/run_tests.py`.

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


---

<a id="future-enhancements"></a>

## 🚀 Future Enhancements

- [x] Real-time sync — **done in v2.0.0**
- [x] Full React frontend — **done in v3.0.0**
- [x] Biometric unlock (fingerprint / Face ID) with password fallback — **done in v3.0.0**
- [x] One combined app shell with unified selection toolbar, Shared and Activity views, landing page and in-app About — **done in v5.0.0**
- [ ] Custom domain (`vault.is-a.dev`) once the is-a.dev appeal is approved
- [ ] Shared state for firewall/passkey challenges (multi-instance hosting)
- [ ] Professional security audit

---

<a id="license"></a>

## 📄 License

MIT License — see [LICENSE](LICENSE).

---

<a id="author"></a>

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
