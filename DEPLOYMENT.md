# 🚀 Deployment Guide

> How to put FileVault on the internet — free, secure, and open source.
> **Nothing here is deployed yet.** These are ready-to-use configs:
> pick a path, create the account, and deploy. The code is the same
> in every path — only where it runs changes.

---

## 📋 Table of Contents

- [Which Free Path Should I Pick?](#which-free-path-should-i-pick)
- [Option 1: Render Free (Recommended)](#option-1-render-free-recommended)
- [Option 2: Oracle Always Free VM](#option-2-oracle-always-free-vm)
- [Option 3: Self-Hosted with Docker + Caddy](#option-3-self-hosted-with-docker--caddy)
  - [Firewall (UFW) — self-hosted servers](#firewall-ufw--self-hosted-servers)
- [Option 4: Fly.io](#option-4-flyio)
- [Database: SQLite or Postgres?](#database-sqlite-or-postgres)
- [Environment Variables](#environment-variables)
- [What Each Free Tier Actually Gives You](#what-each-free-tier-actually-gives-you)

---

## Which Free Path Should I Pick?

| Path | Card needed? | Always on? | Data survives? | Best for |
|---|---|---|---|---|
| **Render Free** | ❌ No | ❌ Sleeps after 15 min idle | ⚠️ Only with Neon Postgres | Trying it out, sharing a demo link |
| **Oracle Always Free VM** | ✅ Yes (to sign up) | ✅ Yes | ✅ Yes, persistent volume | A real, always-on personal vault |
| **Docker + Caddy (own server)** | — | ✅ Yes | ✅ Yes | Full control, your own hardware/VPS |
| **Fly.io** | ✅ Yes ($5/mo credit) | ⚠️ Sleeps unless paid | ✅ Yes, 1 GB volume | Small always-on app on the free credit |

**Recommended:** start with **Render Free** (no card, 10 minutes to a
live link). If you want it always on with data that never disappears,
move to the **Oracle Always Free VM** — it is free forever, but Oracle
asks for a card when you sign up (it is not charged).

---

## Option 1: Render Free (Recommended)

No card needed. Free forever, but it sleeps when idle.

### Steps

1. Push this repo to GitHub.
2. Go to [render.com](https://render.com) → **New → Web Service** →
   pick this repo. Render reads `render.yaml` automatically.
3. Set these in Render → Environment:
   - `FILEVAULT_ALLOWED_ORIGINS` → `https://<your-service>.onrender.com`
   - `FILEVAULT_DATABASE_URL` → your Neon connection string (below)
4. Deploy. Your vault is live at `https://<your-service>.onrender.com`.

### Keep Your Data (Important)

Render Free has an **ephemeral filesystem** — anything saved on the
instance's disk is lost on redeploy or restart. So for the free path:

1. Create a free project at [Neon](https://neon.tech) (free Postgres,
   no card). Copy its connection string.
2. Set it as `FILEVAULT_DATABASE_URL` in Render. FileVault then stores
   all accounts, metadata and the audit log in Neon, where they
   survive restarts.
3. Uploaded file **blobs** still live on the Render disk, so treat
   Render Free as a demo: files can disappear on redeploy. For files
   that must never disappear, use Option 2.

### Honest Limits

- Sleeps after **15 minutes** with no traffic. The first visit after
  that takes ~30–60 seconds to wake up.
- 750 free instance hours per month (enough for one service).
- No persistent disk on the free plan.

---

## Option 2: Oracle Always Free VM

Always on, data survives, free forever — but Oracle asks for a card
at sign-up (verification only, not charged for Always Free resources).

### Steps

1. Create an [Oracle Cloud](https://cloud.oracle.com) account and an
   Always Free VM (Ampere A1, 1 OCPU / 6 GB RAM is free).
2. Open ports **80** and **443** in the VM's firewall / security list.
3. On the VM:
   ```bash
   sudo apt update && sudo apt install -y docker.io docker-compose-plugin
   git clone https://github.com/nahshalmeethal/filevault-secure-vault.git
   cd filevault-secure-vault
   cp .env.example .env
   # Edit .env: set DOMAIN, FILEVAULT_JWT_SECRET, FILEVAULT_ALLOWED_ORIGINS
   docker compose up -d --build
   ```
4. Point your domain at the VM's public IP. Caddy gets HTTPS
   automatically. Your vault is live at `https://<your-domain>`.

### Honest Limits

- Oracle's free tier is generous but the sign-up and the console are
  fiddly, and free VMs can be reclaimed if the account goes idle for
  a long time. Keep a backup of `/data` (the volume holds the SQLite
  database + encrypted blobs).
- You are your own admin: keep the VM updated (`apt update`).

---

## Option 3: Self-Hosted with Docker + Caddy

Any Linux server or VPS you already have.

### Steps

```bash
git clone https://github.com/nahshalmeethal/filevault-secure-vault.git
cd filevault-secure-vault
cp .env.example .env
# Edit .env: DOMAIN, FILEVAULT_JWT_SECRET, FILEVAULT_ALLOWED_ORIGINS
docker compose up -d --build
```

- `docker-compose.yml` runs two containers: the **backend** and
  **Caddy** (reverse proxy, automatic free HTTPS via Let's Encrypt).
- Data lives in the named volume `filevault-data` — it survives
  restarts and rebuilds. Back it up with:
  ```bash
  docker run --rm -v filevault-data:/data -v $(pwd):/backup \
    alpine tar czf /backup/filevault-data-backup.tar.gz -C /data .
  ```
- Logs: `docker compose logs -f backend`

### Firewall (UFW) — self-hosted servers

Only SSH, HTTP and HTTPS should ever be reachable. The backend
port (8000) is **never** exposed directly — Caddy is the only thing
listening on 80/443 and it proxies to the backend inside Docker.

```bash
sudo ufw allow 22/tcp    # SSH — keep this, or you lock yourself out
sudo ufw allow 80/tcp    # HTTP (Caddy redirects to HTTPS)
sudo ufw allow 443/tcp   # HTTPS
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw enable
sudo ufw status verbose  # should show only 22, 80, 443 allowed
```

On top of UFW, FileVault has its own in-app firewall (v2.2.0):
an IP blocklist that auto-blocks abusive IPs for 1 hour (20 failed
logins or 50 rate-limit hits in 10 minutes), plus optional
`FILEVAULT_BLOCKED_IPS` / `FILEVAULT_ALLOWED_IPS` lists in `.env`.
The in-app firewall is in-memory per process — for multi-worker
setups, UFW + a proxy-level firewall are the real protection.

---

## Option 4: Fly.io

Fly.io gives new accounts a **$5/month credit**, but a **card is
required** to claim it. That credit covers one small always-on
machine; above that you pay.

```bash
fly launch --no-deploy
fly volumes create filevault_data --size 1 --region sin
fly secrets set FILEVAULT_JWT_SECRET=$(python3 -c "import secrets; print(secrets.token_hex(32))")
fly deploy
```

`fly.toml` is already in this repo. The volume keeps the SQLite
database + encrypted blobs between deploys.

---

## Database: SQLite or Postgres?

| | SQLite (default) | Postgres (optional) |
|---|---|---|
| Set | Nothing — it just works | `FILEVAULT_DATABASE_URL=postgres://...` |
| Needs | Nothing extra | `psycopg` (in requirements.txt) |
| Best for | Local, Docker, Oracle VM, Fly.io volume | Render Free + Neon (data survives) |
| Free option | — | Neon free tier (no card) |

The same tables are created in both. Switching is just the one
environment variable — no code change.

---

## Environment Variables

| Variable | Required? | Default | What it does |
|---|---|---|---|
| `FILEVAULT_ENV` | No | `development` | `production` refuses to start without a real secret |
| `FILEVAULT_JWT_SECRET` | **Yes, in production** | dev default | Signs login tokens. 32+ random characters |
| `FILEVAULT_STORAGE` | No | `backend/storage` | Where the DB + encrypted blobs live |
| `FILEVAULT_DATABASE_URL` | No | SQLite | Set to a `postgres://` URL for Postgres |
| `FILEVAULT_ALLOWED_ORIGINS` | No | localhost:8000 | Exact frontend origin(s), comma-separated |
| `FILEVAULT_MAX_UPLOAD_MB` | No | `1024` | Max upload size in MB (1 GB per file) |
| `FILEVAULT_RATE_LIMIT_AUTH_PER_MINUTE` | No | `10` | Login/register/2FA attempts per IP/min |
| `FILEVAULT_RATE_LIMIT_SHARE_PER_MINUTE` | No | `20` | Share downloads per IP/min |
| `FILEVAULT_HUMAN_CHECK` | No | `on` | "Are you human?" check on register (off skips it) |
| `FILEVAULT_BLOCKED_IPS` | No | — | IPs that always get 403 (comma-separated) |
| `FILEVAULT_ALLOWED_IPS` | No | — | When set, ONLY these IPs can reach the API |
| `FILEVAULT_FIREWALL_BLOCK_SECONDS` | No | `3600` | Auto-block duration (1 hour) |
| `FILEVAULT_FIREWALL_WINDOW_SECONDS` | No | `600` | Abuse window (10 minutes) |
| `FILEVAULT_FIREWALL_FAILED_LOGIN_LIMIT` | No | `20` | Failed logins in the window → auto-block |
| `FILEVAULT_FIREWALL_RATE_LIMIT_HITS` | No | `50` | Rate-limit hits in the window → auto-block |
| `DOMAIN` | Docker only | — | Your domain, for Caddy HTTPS |

Generate a secret with:

```bash
python3 -c "import secrets; print(secrets.token_hex(32))"
```

---

## What Each Free Tier Actually Gives You

- **Render Free:** 750 hours/month, 512 MB RAM, sleeps after 15 min
  idle, ephemeral disk, no card. Good for a demo.
- **Neon Free:** 0.25 compute units, 512 MB storage, no card. Good
  for the database behind Render Free.
- **Oracle Always Free:** 2 Ampere VMs (1 OCPU / 6 GB each), 200 GB
  storage, always on. Card needed at sign-up, not charged.
- **Fly.io:** $5/month credit, card required, 1 GB volume included
  in the config here.

**None of these are deployed yet.** When you deploy one, update the
README's Deployment section with the live link.

---

**Built with ❤️ for Cybersecurity Education**
