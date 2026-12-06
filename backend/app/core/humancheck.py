"""Are you human?" bot check (v2.2.0) — built in, no external service.

No API key, no third party: the server issues a small arithmetic
question, the answer stays on the server, and the frontend shows
only the question. Challenges are single-use and expire after 5
minutes. A registration submitted less than 2 seconds after the
challenge was issued is rejected — too fast for a human to read
and answer. A hidden honeypot field (humans never fill it) rejects
bots that fill every form field.

Where it applies:
  * Registration — always required while the check is enabled.
  * Login — only after 3 failed attempts from the same IP; a normal
    login is never interrupted by a challenge.

Config: FILEVAULT_HUMAN_CHECK=on (default) | off. Off skips the
challenge entirely (honeypot still applies — it costs nothing).

Swapping in a real CAPTCHA later (reCAPTCHA / hCaptcha / Cloudflare
Turnstile) — documented hook, NOT wired in, no keys exist:
  * Set FILEVAULT_CAPTCHA_PROVIDER=recaptcha|hcaptcha|turnstile,
    FILEVAULT_CAPTCHA_SITE_KEY=<public key>,
    FILEVAULT_CAPTCHA_SECRET_KEY=<secret key> (server-side only).
  * Replace issue_challenge()/verify_challenge() here with a call
    to the provider's verify endpoint, keep the same function
    signatures, and have the frontend render the provider widget
    instead of the arithmetic box. Nothing else in auth.py changes.
"""
import random
import secrets
import time

from .config import HUMAN_CHECK_ENABLED

CHALLENGE_TTL_SECONDS = 5 * 60      # a challenge lives 5 minutes
MIN_HUMAN_SECONDS = 2.0             # faster than this = a bot
LOGIN_FAILURES_BEFORE_CHALLENGE = 3

# challenge_id -> {"answer": int, "issued_at": float}
_challenges: dict[str, dict] = {}
# client IP -> number of failed logins since the last success
_failed_logins: dict[str, int] = {}


def issue_challenge() -> dict:
    """Create a challenge. The answer is NEVER in the response."""
    a = random.randint(2, 9)
    b = random.randint(2, 9)
    op = random.choice(["+", "-", "*"])
    answer = {"+": a + b, "-": a - b, "*": a * b}[op]
    challenge_id = secrets.token_urlsafe(24)
    _challenges[challenge_id] = {"answer": answer,
                                 "issued_at": time.monotonic()}
    return {"challenge_id": challenge_id,
            "question": f"{a} {op} {b} = ?"}


def verify_challenge(challenge_id: str | None,
                     answer: str | None) -> tuple[bool, str]:
    """Single-use check. Returns (ok, reason).

    Reasons: "ok" | "missing" | "expired" | "reused" | "wrong" |
    "too_fast". A used or expired challenge can never be replayed.
    """
    if not HUMAN_CHECK_ENABLED:
        return True, "ok"
    if not challenge_id or answer is None or str(answer).strip() == "":
        return False, "missing"
    record = _challenges.pop(challenge_id, None)
    if record is None:
        return False, "reused"
    now = time.monotonic()
    if now - record["issued_at"] > CHALLENGE_TTL_SECONDS:
        return False, "expired"
    if now - record["issued_at"] < MIN_HUMAN_SECONDS:
        return False, "too_fast"
    try:
        given = int(str(answer).strip())
    except ValueError:
        return False, "wrong"
    if given != record["answer"]:
        return False, "wrong"
    return True, "ok"


HUMAN_ERRORS = {
    "missing": "Please prove you're human first — answer the "
               "'Are you human?' question.",
    "expired": "That human check expired — please answer the new "
               "question and try again.",
    "reused": "That human check was already used — please answer "
              "the new question and try again.",
    "wrong": "Wrong answer to the 'Are you human?' question — "
             "please try again.",
    "too_fast": "That was too fast for a human — please wait a "
                "moment, answer the question and try again.",
}


def human_error_message(reason: str) -> str:
    return HUMAN_ERRORS.get(reason,
                            "Please prove you're human and try again.")


def record_failed_login(ip: str) -> None:
    _failed_logins[ip] = _failed_logins.get(ip, 0) + 1


def record_successful_login(ip: str) -> None:
    _failed_logins.pop(ip, None)


def login_needs_challenge(ip: str) -> bool:
    """True once an IP has failed 3 logins since its last success."""
    return (HUMAN_CHECK_ENABLED
            and _failed_logins.get(ip, 0)
            >= LOGIN_FAILURES_BEFORE_CHALLENGE)
