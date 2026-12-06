# 🔐 FileVault — Secure File Vault System

> A modern, secure file vault with FastAPI backend, AES-256-GCM encryption, JWT login, and a mobile PWA for Android & iOS

**Version: v1.1.0** · MIT License

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Python](https://img.shields.io/badge/Python-3.10%2B-blue)](https://python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115%2B-green)](https://fastapi.tiangolo.com)
[![Version](https://img.shields.io/badge/Version-v1.1.0-brightgreen)](README.md)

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
- **User login** with JWT tokens
- **Modern web security** patterns and best practices
- **Cross-platform use** — desktop, Android & iOS via PWA

### Why FileVault?

In an era where data breaches are common, FileVault gives you:

- ✅ **Encrypted storage** — files are stored as encrypted blobs, never plain text
- ✅ **Your password, your files** — only you can decrypt your own files
- ✅ **Tamper detection** — decryption fails if a file is changed
- ✅ **Secure deletion** — deleted files are overwritten before removal
- ✅ **Audit log** — every upload, download and delete is recorded
- ✅ **Mobile-first** — install it like an app with PWA

---

## ✨ Features

### Core Security Features

- 🔒 **AES-256-GCM Encryption** — industry-standard authenticated encryption
- 🔑 **PBKDF2 Key Derivation** — 200,000 iterations, random salt per file
- 👤 **JWT Login** — register, log in, and get a token (24 hours)
- 🛡️ **Tamper Detection** — integrity check on every download
- 🗑️ **Secure Deletion** — files are overwritten with random bytes first
- 📝 **Audit Logging** — a full trail of uploads, downloads and deletes

### User Experience

- 🎨 **Modern Dark UI** — clean, minimal, high contrast
- 📤 **Drag & Drop Upload** — drop a file, set a file password, done
- 🔍 **Real-time Search** — filter your files instantly
- 📱 **Responsive Design** — works on desktop, tablet and mobile
- 📊 **File Management** — labels, categories and notes

### Mobile & PWA

- 📲 **Progressive Web App** — install it like a native app
- 🌐 **Offline Support** — the app shell works offline (service worker)
- 🏠 **Add to Home Screen** — Android & iOS

---

## 🛠️ Technology Stack

### Backend

- **FastAPI** — high-performance Python web framework
- **Uvicorn** — ASGI server
- **Python Cryptography** — AES-256-GCM encryption
- **PyJWT** — JWT login tokens

### Frontend

- **HTML / CSS / JavaScript** — minimal PWA, served by the backend
- **Service Worker** — offline app shell
- **Web Manifest** — installable on Android & iOS

> **Note:** v1.1.0 ships a minimal working PWA frontend. A full React
> frontend (as in the original plan) is a later step — see
> [Future Enhancements](#future-enhancements).

### Security

- **AES-256-GCM** — authenticated encryption
- **PBKDF2-HMAC-SHA256** — key derivation (600,000 iterations for accounts)
- **CORS** — locked to the local frontend by default

---

## 🏗️ Architecture

```
┌────────────────────────────────────────────────┐
│              USER DEVICE                        │
│  ┌──────────────────────────────────────────┐  │
│  │    PWA Frontend                          │  │
│  │  • Drag & Drop UI                        │  │
│  │  • Login / Register                      │  │
│  │  • Search & Filter                       │  │
│  └──────────────────────────────────────────┘  │
│                    ↕ HTTPS / localhost           │
│  ┌──────────────────────────────────────────┐  │
│  │    FastAPI Backend                       │  │
│  │  • JWT Auth Endpoints                    │  │
│  │  • File Upload / Download / Delete       │  │
│  │  • Encryption Layer (AES-256-GCM)        │  │
│  └──────────────────────────────────────────┘  │
│                    ↕                            │
│  ┌──────────────────────────────────────────┐  │
│  │    File System Storage                   │  │
│  │  • storage/files/    (encrypted blobs)   │  │
│  │  • storage/metadata/ (file index)        │  │
│  │  • storage/audit/    (audit log)         │  │
│  │  • storage/users.json (accounts)         │  │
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
   - Metadata (filename, size, category, timestamp)
   - Audit log (action, user, timestamp, file ID)
   - Account password hashes (never plain passwords)
   ```

### Security Properties

✅ **Confidentiality** — AES-256 protects file content
✅ **Integrity** — GCM tag catches tampering
✅ **Authenticity** — JWT login, per-file passwords
✅ **Forward Secrecy** — unique salt per file
✅ **Tamper Resistance** — wrong password or changed file = failed decrypt

### Honest Limits (v1.1.0)

- Encryption happens on the **server** when you upload. True client-side
  (browser) encryption is a later step — the server never stores your
  file password, but it does see the file while encrypting it.
- Accounts and metadata are stored in **JSON files**, not a database yet.
  That is the next enhancement.
- The web UI uses plain HTTP on localhost only — never expose it on a
  network without HTTPS.

### Threat Model

**Protected Against:**

- Unauthorised file access (JWT + per-file passwords)
- Data breach (encrypted storage)
- File tampering (authenticated encryption)
- Weak passwords (PBKDF2 iterations)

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
by the backend itself. No separate frontend build step in v1.1.0.

API docs: `http://127.0.0.1:8000/docs`

### Step 4: Run the Tests

```bash
python3 tests/run_tests.py
```

This starts a test server, registers a user, uploads, downloads and
deletes a test file, and checks the audit log. All checks must pass.

---

## ⚙️ How It Works

### 1. Register & Log In

```
Register → username + password (hashed with PBKDF2)
Log in   → get a JWT token (valid 24 hours)
```

### 2. File Upload

```
Choose file → enter a file password → Encrypt (AES-256-GCM)
→ Save encrypted blob + metadata → Return file ID
```

### 3. File Download

```
Request file → enter the file password → Verify GCM tag
→ Decrypt → Download the original file
```

### 4. Secure Deletion

```
Delete → Overwrite blob with random bytes → Remove file
→ Log to audit → Remove metadata
```

---

## 📖 Usage Guide

### Adding Files

1. Register / log in
2. Drag & drop a file, or browse for one
3. Enter a **file password** (required, at least 8 characters)
4. Add a label, category and notes (optional)
5. Click **Encrypt & Upload**

### Viewing Files

- Browse your file list
- Search by name
- Download with your file password
- Delete to securely remove a file

⚠️ **Important:** Forgotten file passwords cannot be recovered.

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

GET /api/auth/me
Authorization: Bearer <JWT>
```

### File Endpoints (all need `Authorization: Bearer <JWT>`)

```http
POST /api/files/upload
Content-Type: multipart/form-data
file: <file> (required)
password: string (required, 8+ chars)
label, category, notes: string (optional)

GET /api/files
GET /api/files/{file_id}

POST /api/files/{file_id}/download
Content-Type: application/json
{"password": "your-file-password"}

DELETE /api/files/{file_id}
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
│   │   ├── main.py              # FastAPI app (v1.1.0)
│   │   ├── core/
│   │   │   ├── config.py        # Settings, storage paths, JWT
│   │   │   ├── crypto.py        # AES-256-GCM + secure delete
│   │   │   ├── security.py      # User accounts + JWT auth
│   │   │   └── storage.py       # Metadata + audit log
│   │   └── routes/
│   │       ├── auth.py          # Register / login / me
│   │       └── files.py         # Upload / list / download / delete
│   ├── storage/                 # Created at runtime (git-ignored)
│   └── requirements.txt
├── frontend/
│   ├── index.html               # PWA app
│   ├── app.js                   # Login, upload, list, download
│   ├── styles/app.css           # Dark theme
│   ├── manifest.webmanifest     # Installable PWA
│   └── sw.js                    # Offline service worker
├── tests/
│   └── run_tests.py             # End-to-end API tests
├── LICENSE
├── .gitignore
└── README.md
```

---

## 📝 Changelog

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
- [ ] Database integration — replace JSON file storage
- [ ] File sharing with password links
- [ ] Two-factor authentication
- [ ] File versioning
- [ ] Real-time sync
- [ ] Native mobile apps
- [ ] Full React frontend (replacing the minimal PWA)
- [ ] Client-side (browser) encryption, so the server never sees plain files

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
