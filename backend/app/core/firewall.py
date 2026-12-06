"""In-app firewall (v2.2.0) — IP blocklist in the backend.

What it does:
  * Manual deny list: FILEVAULT_BLOCKED_IPS (comma-separated IPs).
  * Optional allow list: FILEVAULT_ALLOWED_IPS — when set, ONLY
    those IPs can reach the API at all; everyone else gets 403.
  * Auto-block: an IP is blocked for 1 hour (FILEVAULT_FIREWALL_
    BLOCK_SECONDS, default 3600) after 20 failed logins or 50
    rate-limit hits within 10 minutes (FILEVAULT_FIREWALL_WINDOW_
    SECONDS, default 600; limits via FILEVAULT_FIREWALL_FAILED_
    LOGIN_LIMIT / FILEVAULT_FIREWALL_RATE_LIMIT_HITS).
  * Blocked IPs get 403 with a clear message, and the attempt is
    written to the audit log (action "firewall_block").

Honest limit: state is IN-MEMORY per process. One worker = one
blocklist. For multi-worker deployments, put a real firewall in
front — UFW on the host (see DEPLOYMENT.md) or a reverse proxy
with rate limiting (Caddy). The in-app firewall still protects
the common single-worker free deployments.
"""
import time
from collections import deque

from fastapi.responses import JSONResponse
from starlette.middleware.base import BaseHTTPMiddleware

from .config import (
    ALLOWED_IPS,
    BLOCKED_IPS,
    FIREWALL_BLOCK_SECONDS,
    FIREWALL_FAILED_LOGIN_LIMIT,
    FIREWALL_RATE_LIMIT_HITS,
    FIREWALL_WINDOW_SECONDS,
)

BLOCK_MESSAGE = ("Your IP address is blocked by the FileVault firewall. "
                 "If you believe this is a mistake, contact the vault "
                 "owner and try again later.")
ALLOW_MESSAGE = ("Your IP address is not on the FileVault allow list.")

# ip -> unix timestamp when the auto-block expires
_auto_blocked: dict[str, float] = {}
# ip -> deque of event timestamps (failed logins / rate-limit hits)
_failed_logins: dict[str, deque] = {}
_rate_hits: dict[str, deque] = {}


def _prune(events: deque, now: float) -> None:
    while events and events[0] <= now - FIREWALL_WINDOW_SECONDS:
        events.popleft()


def _maybe_block(ip: str, events: deque, limit: int, now: float) -> None:
    if len(events) >= limit:
        _auto_blocked[ip] = now + FIREWALL_BLOCK_SECONDS
        events.clear()


def record_failed_login(ip: str) -> None:
    now = time.monotonic()
    events = _failed_logins.setdefault(ip, deque())
    _prune(events, now)
    events.append(now)
    _maybe_block(ip, events, FIREWALL_FAILED_LOGIN_LIMIT, now)


def record_rate_limit_hit(ip: str) -> None:
    now = time.monotonic()
    events = _rate_hits.setdefault(ip, deque())
    _prune(events, now)
    events.append(now)
    _maybe_block(ip, events, FIREWALL_RATE_LIMIT_HITS, now)


def is_blocked(ip: str) -> tuple[bool, str]:
    """(blocked?, message). Manual lists + allow list + auto-blocks."""
    if ALLOWED_IPS and ip not in ALLOWED_IPS:
        return True, ALLOW_MESSAGE
    if ip in BLOCKED_IPS:
        return True, BLOCK_MESSAGE
    until = _auto_blocked.get(ip)
    if until is not None:
        if time.monotonic() < until:
            return True, BLOCK_MESSAGE
        del _auto_blocked[ip]  # block expired — unblocked automatically
    return False, ""


def reset_for_tests() -> None:
    """Clear in-memory firewall state (tests only)."""
    _auto_blocked.clear()
    _failed_logins.clear()
    _rate_hits.clear()


def _log_blocked(ip: str, reason: str) -> None:
    """Write the blocked attempt to the audit log; never crash."""
    try:
        from .database import AuditLog, db_session
        db = db_session()
        try:
            db.add(AuditLog(action="firewall_block", user=ip,
                            detail=reason))
            db.commit()
        finally:
            db.close()
    except Exception:
        pass


class FirewallMiddleware(BaseHTTPMiddleware):
    """Reject blocked IPs with 403 before any route runs."""

    async def dispatch(self, request, call_next):
        ip = request.client.host if request.client else "unknown"
        blocked, message = is_blocked(ip)
        if blocked:
            _log_blocked(ip, message)
            return JSONResponse(status_code=403, content={"detail": message})
        return await call_next(request)
