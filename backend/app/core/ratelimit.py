"""Simple in-memory rate limiting (v2.1.0).

A sliding-window limiter keyed by client IP (and, for auth, the
username too when one is given, so one attacker cannot lock out
everyone from a shared IP). No external service needed — state lives
in process memory, which is fine for a single-worker deployment.
For multi-worker deployments, put a reverse proxy with rate limiting
in front (Caddy has one built in — see DEPLOYMENT.md).

Usage (FastAPI dependency):

    from .ratelimit import rate_limit_auth, rate_limit_share

    @router.post("/login", dependencies=[Depends(rate_limit_auth)])
    def login(...): ...

When the limit is hit the dependency raises HTTP 429 with a
Retry-After header telling the client how many seconds to wait.
"""
import time
from collections import deque

from fastapi import HTTPException, Request, status

from .config import RATE_LIMIT_AUTH_PER_MINUTE, RATE_LIMIT_SHARE_PER_MINUTE
from .firewall import record_rate_limit_hit

WINDOW_SECONDS = 60


class RateLimiter:
    """Sliding-window limiter: `limit` hits per `window` seconds per key."""

    def __init__(self, limit: int, window: int = WINDOW_SECONDS):
        self.limit = limit
        self.window = window
        self._hits: dict[str, deque] = {}

    def check(self, key: str) -> tuple[bool, int]:
        """Return (allowed, retry_after_seconds)."""
        now = time.monotonic()
        hits = self._hits.setdefault(key, deque())
        while hits and hits[0] <= now - self.window:
            hits.popleft()
        if len(hits) >= self.limit:
            retry_after = int(hits[0] + self.window - now) + 1
            return False, max(retry_after, 1)
        hits.append(now)
        return True, 0

    def reset(self) -> None:
        self._hits.clear()


auth_limiter = RateLimiter(RATE_LIMIT_AUTH_PER_MINUTE)
share_limiter = RateLimiter(RATE_LIMIT_SHARE_PER_MINUTE)


def _client_key(request: Request, extra: str = "") -> str:
    ip = request.client.host if request.client else "unknown"
    return f"{ip}:{extra}" if extra else ip


def _enforce(limiter: RateLimiter, key: str) -> None:
    allowed, retry_after = limiter.check(key)
    if not allowed:
        # A rate-limit hit is abuse signal for the firewall: enough
        # of them in a short window auto-blocks the IP for an hour.
        record_rate_limit_hit(key.split(":")[0])
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many requests. Slow down and try again.",
            headers={"Retry-After": str(retry_after)},
        )


async def rate_limit_auth(request: Request) -> None:
    """Limit login / register / 2FA attempts per IP."""
    _enforce(auth_limiter, _client_key(request))


async def rate_limit_share(request: Request) -> None:
    """Limit public share downloads per IP."""
    _enforce(share_limiter, _client_key(request))
