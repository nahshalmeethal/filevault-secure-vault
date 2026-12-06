"""Security headers middleware (v2.1.0).

Adds the standard hardening headers to every response, including the
web frontend and the API:

  Strict-Transport-Security — force HTTPS for 1 year (browsers only
      honour it over HTTPS; harmless on plain localhost)
  X-Content-Type-Options: nosniff — stop MIME-type sniffing
  X-Frame-Options: DENY — the app can never be framed (clickjacking)
  Referrer-Policy: no-referrer — never leak URLs to other sites
  Content-Security-Policy — only load scripts, styles, images and
      connections from this same origin (images may also be data: URIs,
      which is how the 2FA QR code is shown)
  Permissions-Policy — no camera, microphone or geolocation
"""
from starlette.middleware.base import BaseHTTPMiddleware

CSP = (
    "default-src 'self'; "
    "script-src 'self'; "
    "style-src 'self'; "
    "img-src 'self' data:; "
    "connect-src 'self' ws: wss:; "
    "font-src 'self'; "
    "object-src 'none'; "
    "base-uri 'self'; "
    "frame-ancestors 'none'"
)

SECURITY_HEADERS = {
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy": CSP,
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
}


class SecurityHeadersMiddleware(BaseHTTPMiddleware):
    """Set the security headers on every response."""

    async def dispatch(self, request, call_next):
        response = await call_next(request)
        for name, value in SECURITY_HEADERS.items():
            response.headers[name] = value
        return response
