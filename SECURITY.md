# 🔐 Security Policy

FileVault is an open-source personal project. This file explains what
is protected, what is not, and how to report a problem.

---

## Supported Versions

| Version | Supported |
|---|---|
| v2.1.x (latest) | ✅ Yes |
| v2.0.x and older | ❌ No — please upgrade |

---

## Threat Model

### Protected Against

- **Unauthorised file access** — JWT login, per-file passwords, TOTP
  two-factor auth, per-user file isolation (another user gets 404,
  not "access denied", so file IDs cannot be probed).
- **Data breach** — files are stored as AES-256-GCM encrypted blobs;
  a stolen disk or database gives an attacker ciphertext, not files.
- **File tampering** — the GCM authentication tag fails decryption
  if a blob is changed.
- **Guessed passwords** — account passwords are PBKDF2-HMAC-SHA256
  (600,000 iterations, per-user salt); file passwords use 200,000
  iterations. Login/register/2FA are rate-limited (10/min per IP),
  share downloads are rate-limited (20/min per IP).
- **Guessed share links** — share passwords, optional expiry, revoke,
  download counter.
- **Weak transport** — security headers on every response (HSTS,
  `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: no-referrer`, Content-Security-Policy),
  CORS locked to exact origins (no wildcard), HTTPS via Caddy /
  Render / Fly in the deployment configs.
- **Plain-text leaks** — since v2.1.0, uploads are encrypted in the
  browser by default (WebCrypto), so the server never sees the plain
  file unless the user unticks that box.

### NOT Protected Against

- **Keyloggers or malware on the client device** — if the device is
  compromised, the file password typed there is compromised too.
- **A forgotten file password** — files cannot be recovered. There
  is no "reset password" for file passwords, by design.
- **A forgotten vault account password with 2FA on and no backup
  codes** — the account cannot be recovered.
- **Physical access to an unlocked device** — a logged-in browser
  session is an open vault.
- **A weak JWT secret** — if `FILEVAULT_JWT_SECRET` leaks, anyone
  can forge login tokens. That is why production refuses to start
  without a long random secret (see below).
- **Denial of service at scale** — the built-in rate limiter is
  in-memory and per-process. It stops casual guessing, not a
  distributed flood. Put Caddy / a CDN in front for real traffic.

---

## Secrets & Key Handling

- **Never commit a secret.** `FILEVAULT_JWT_SECRET` comes from the
  environment only. `.env` is git-ignored. The dev default
  (`dev-only-change-me-in-production`) is refused in production —
  the server will not start with it.
- **Generate a secret with:**
  ```bash
  python3 -c "import secrets; print(secrets.token_hex(32))"
  ```
- **If a secret leaks, rotate it.** Everyone will be logged out
  (their tokens stop verifying), which is the point — set the new
  secret and log in again.
- **File passwords are never stored.** Only the encrypted blob and
  the PBKDF2-derived key material inside it. Account passwords are
  stored only as salted hashes.
- **Backups are encrypted too** — the volume holds encrypted blobs
  and password hashes, never plain files. Guard the backup anyway:
  the hashes of weak passwords can be cracked.

---

## Reporting a Vulnerability

FileVault has **not** had a professional security audit. If you find
a security problem:

1. **Do not open a public GitHub issue for it.**
2. Email the maintainer (see the README author section) or open a
   **private** security advisory on GitHub, with:
   - What the problem is, and what an attacker could do with it
   - Steps to reproduce it
   - The version you tested (see `/api/health`)
3. You will get a reply, a fix, and credit in the changelog (if you
   want it).

Please give the maintainer a reasonable time to fix it before
disclosing it publicly.

---

## Security Checklist Before You Deploy

- [ ] `FILEVAULT_ENV=production`
- [ ] `FILEVAULT_JWT_SECRET` is long, random, and only in the
      environment (never in git, never in a screenshot)
- [ ] `FILEVAULT_ALLOWED_ORIGINS` is your exact domain (no `*`)
- [ ] HTTPS is on (Caddy / Render / Fly all do this for you)
- [ ] Backups of the data volume exist, and are stored safely
- [ ] You have your 2FA backup codes saved somewhere safe
