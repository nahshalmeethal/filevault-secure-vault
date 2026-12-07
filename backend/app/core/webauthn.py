"""Browser biometric unlock (v3.0.0) — WebAuthn passkeys.

After login, a user can register a platform authenticator
(fingerprint / Face ID) in Settings > Security. On the login page
"Unlock with fingerprint / Face ID" is offered as an alternative to
the password. Password login always keeps working, and if the
device or browser has no WebAuthn support the option is hidden —
the user can never be locked out by this feature.

How it works (server side):
  * Registration: the server issues a challenge; the browser's
    authenticator creates a credential and returns an attestation
    object. The server checks the challenge, origin, RP id hash,
    flags and (for "packed" self-attestation) the signature, then
    stores the credential's public key in the database
    (webauthn_credentials table). Only "none" and "packed"
    self-attestation are accepted — no attestation certificate
    chains are verified, and no biometric data ever leaves the
    user's device: the server only ever sees a public key.
  * Login: the server issues a challenge for the named user's
    credentials; the browser returns an assertion. The server
    verifies the signature with the stored public key, checks the
    counter (clone detection) and issues a JWT — or, when the
    account has TOTP 2FA on, a 2FA challenge token instead, exactly
    like password login. 2FA keeps working alongside passkeys.

Only the standard library plus `cryptography` (already a
dependency) is used — no extra WebAuthn library. ES256 (P-256)
and RS256 credentials are supported.

Challenges are single-use, 5 minutes, kept in memory (the same
single-process assumption as core/sync.py and the 2FA challenge
tokens in core/security.py).
"""
import base64
import hashlib
import json
import secrets
import time
from datetime import datetime, timezone

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import (
    ec, padding, rsa, utils,
)

# ------------------------------------------------------------------
# base64url helpers (WebAuthn uses unpadded base64url).
# ------------------------------------------------------------------

def b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode("ascii")


def b64url_decode(value: str) -> bytes:
    value = (value or "").strip()
    pad = "=" * (-len(value) % 4)
    return base64.urlsafe_b64decode(value + pad)


# ------------------------------------------------------------------
# Minimal CBOR decoder — enough for attestation objects.
# Supports major types 0–7 with definite lengths, byte/text
# strings, arrays, maps, small ints and true/false/null.
# ------------------------------------------------------------------

class CBORError(ValueError):
    pass


def _cbor_read_length(data: bytes, pos: int, minor: int):
    if minor < 24:
        return minor, pos
    if minor == 24:
        return data[pos], pos + 1
    if minor == 25:
        return int.from_bytes(data[pos:pos + 2], "big"), pos + 2
    if minor == 26:
        return int.from_bytes(data[pos:pos + 4], "big"), pos + 4
    if minor == 27:
        return int.from_bytes(data[pos:pos + 8], "big"), pos + 8
    raise CBORError(f"unsupported CBOR length marker {minor}")


def cbor_decode(data: bytes):
    """Decode one CBOR value; returns (value, bytes_consumed)."""
    if not data:
        raise CBORError("empty CBOR input")
    initial = data[0]
    major = initial >> 5
    minor = initial & 0x1F
    pos = 1
    if major == 7:
        if minor == 20:
            return False, pos
        if minor == 21:
            return True, pos
        if minor == 22:
            return None, pos
        raise CBORError(f"unsupported CBOR simple value {minor}")
    length, pos = _cbor_read_length(data, pos, minor)
    if major == 0:
        return length, pos
    if major == 1:
        return -1 - length, pos
    if major == 2:
        return data[pos:pos + length], pos + length
    if major == 3:
        return data[pos:pos + length].decode("utf-8"), pos + length
    if major == 4:
        items = []
        for _ in range(length):
            item, used = cbor_decode(data[pos:])
            items.append(item)
            pos += used
        return items, pos
    if major == 5:
        out = {}
        for _ in range(length):
            key, used = cbor_decode(data[pos:])
            pos += used
            value, used = cbor_decode(data[pos:])
            pos += used
            out[key] = value
        return out, pos
    raise CBORError(f"unsupported CBOR major type {major}")


# ------------------------------------------------------------------
# Challenges (single-use, 5 minutes).
# ------------------------------------------------------------------

CHALLENGE_TTL_SECONDS = 300

# challenge (base64url) -> {"username", "purpose", "expires"}
_challenges: dict = {}


def new_challenge(username: str, purpose: str) -> str:
    """Create a challenge for one user and one purpose
    ("register" or "login"). Returns the base64url challenge."""
    raw = secrets.token_bytes(32)
    challenge = b64url_encode(raw)
    _challenges[challenge] = {
        "username": username,
        "purpose": purpose,
        "expires": time.time() + CHALLENGE_TTL_SECONDS,
    }
    return challenge


def _take_challenge(challenge: str, username: str,
                    purpose: str) -> bool:
    """Consume a challenge: valid only once, only for the same
    user and purpose, and only before expiry."""
    entry = _challenges.pop(challenge, None)
    if entry is None:
        return False
    if entry["username"] != username or entry["purpose"] != purpose:
        return False
    if entry["expires"] < time.time():
        return False
    return True


def _expected_origin(request) -> set:
    """Origins accepted for WebAuthn: the app's own origin (from
    the request) plus the configured CORS origins."""
    from .config import ALLOWED_ORIGINS
    origins = {str(request.base_url).rstrip("/")}
    origins.update(o.strip() for o in ALLOWED_ORIGINS if o.strip())
    return origins


def rp_id_for(request) -> str:
    """The relying-party id — the host the app is served on."""
    host = request.url.hostname or "localhost"
    return host


# ------------------------------------------------------------------
# Authenticator data + COSE public keys.
# ------------------------------------------------------------------

def _parse_auth_data(auth_data: bytes, rp_id: str):
    """Split authenticator data. Returns a dict with rp_id_hash,
    flags, counter, credential_id and cose_key (raw CBOR bytes),
    or raises ValueError."""
    if len(auth_data) < 37:
        raise ValueError("Authenticator data is too short.")
    rp_id_hash = auth_data[:32]
    if rp_id_hash != hashlib.sha256(rp_id.encode("utf-8")).digest():
        raise ValueError("RP ID hash does not match this server.")
    flags = auth_data[32]
    if not flags & 0x01:  # user present
        raise ValueError("Authenticator reports the user was not "
                         "present.")
    counter = int.from_bytes(auth_data[33:37], "big")
    out = {"flags": flags, "counter": counter,
           "credential_id": None, "cose_key": None}
    if flags & 0x40:  # attested credential data present
        pos = 37
        if len(auth_data) < pos + 18:
            raise ValueError("Attested credential data is truncated.")
        pos += 16  # AAGUID
        cred_len = int.from_bytes(auth_data[pos:pos + 2], "big")
        pos += 2
        if len(auth_data) < pos + cred_len:
            raise ValueError("Credential ID is truncated.")
        out["credential_id"] = auth_data[pos:pos + cred_len]
        pos += cred_len
        # The COSE key is one CBOR value starting at pos.
        _, used = cbor_decode(auth_data[pos:])
        out["cose_key"] = auth_data[pos:pos + used]
    return out


def _cose_public_key(cose_key_bytes: bytes):
    """Parse a COSE public key into (algorithm, DER SPKI bytes).

    ES256 (alg -7, P-256) and RS256 (alg -257) are supported.
    Returns (alg, spki_der).
    """
    key, _ = cbor_decode(cose_key_bytes)
    if not isinstance(key, dict):
        raise ValueError("COSE public key is not a map.")
    kty = key.get(1)
    alg = key.get(3)
    if kty == 2 and alg == -7:  # EC2, ES256
        if key.get(-1) != 1:  # crv 1 = P-256
            raise ValueError("Only the P-256 curve is supported.")
        x = key.get(-2)
        y = key.get(-3)
        if not isinstance(x, bytes) or not isinstance(y, bytes) \
                or len(x) != 32 or len(y) != 32:
            raise ValueError("P-256 public key coordinates are invalid.")
        numbers = ec.EllipticCurvePublicNumbers(
            int.from_bytes(x, "big"), int.from_bytes(y, "big"),
            ec.SECP256R1())
        public_key = numbers.public_key()
    elif kty == 3 and alg == -257:  # RSA, RS256
        n = key.get(-1)
        e = key.get(-2)
        if not isinstance(n, bytes) or not isinstance(e, bytes):
            raise ValueError("RSA public key is invalid.")
        numbers = rsa.RSAPublicNumbers(
            int.from_bytes(e, "big"), int.from_bytes(n, "big"))
        public_key = numbers.public_key()
    else:
        raise ValueError(f"Unsupported credential key type {kty} / "
                         f"algorithm {alg}.")
    spki = public_key.public_bytes(
        serialization.Encoding.DER,
        serialization.PublicFormat.SubjectPublicKeyInfo)
    return alg, spki


def _load_public_key(spki_der: bytes, alg: int):
    return serialization.load_der_public_key(spki_der)


def _verify_signature(spki_der: bytes, alg: int, data: bytes,
                      signature: bytes) -> bool:
    """Verify a WebAuthn signature (ES256: raw r||s, RS256: PKCS#1)."""
    try:
        public_key = _load_public_key(spki_der, alg)
        if alg == -7:
            if len(signature) != 64:
                return False
            r = int.from_bytes(signature[:32], "big")
            s = int.from_bytes(signature[32:], "big")
            der_sig = utils.encode_dss_signature(r, s)
            public_key.verify(der_sig, data, ec.ECDSA(hashes.SHA256()))
        elif alg == -257:
            public_key.verify(signature, data, padding.PKCS1v15(),
                              hashes.SHA256())
        else:
            return False
        return True
    except (InvalidSignature, ValueError, TypeError):
        return False


def _check_client_data(client_data_json: bytes, expected_type: str,
                       challenge: str, request) -> None:
    """Check type, challenge and origin of clientDataJSON."""
    try:
        client_data = json.loads(client_data_json.decode("utf-8"))
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise ValueError("clientDataJSON is not valid JSON.") from exc
    if client_data.get("type") != expected_type:
        raise ValueError("Wrong WebAuthn ceremony type.")
    if client_data.get("challenge") != challenge:
        raise ValueError("Challenge does not match.")
    origin = client_data.get("origin", "")
    if origin not in _expected_origin(request):
        raise ValueError(f"Origin {origin!r} is not this server.")


# ------------------------------------------------------------------
# Registration.
# ------------------------------------------------------------------

def registration_options(username: str, request) -> dict:
    """Options for navigator.credentials.create()."""
    rp_id = rp_id_for(request)
    challenge = new_challenge(username, "register")
    return {
        "challenge": challenge,
        "rp": {"id": rp_id, "name": "FileVault"},
        "user": {
            "id": b64url_encode(username.encode("utf-8")),
            "name": username,
            "displayName": username,
        },
        "pubKeyCredParams": [
            {"type": "public-key", "alg": -7},    # ES256 (P-256)
            {"type": "public-key", "alg": -257},  # RS256
        ],
        "authenticatorSelection": {
            "authenticatorAttachment": "platform",
            "userVerification": "preferred",
        },
        "timeout": 60000,
        "attestation": "none",
    }


def verify_registration(username: str, payload: dict,
                        request) -> dict:
    """Verify a navigator.credentials.create() response.

    Returns {"credential_id", "algorithm", "public_key_spki_b64",
    "transports"} on success; raises ValueError with a plain
    message on any failure.
    """
    response = payload.get("response") or {}
    attestation_object = response.get("attestationObject")
    client_data_json = response.get("clientDataJSON")
    if not attestation_object or not client_data_json:
        raise ValueError("Incomplete registration response.")
    try:
        attestation = b64url_decode(attestation_object)
        client_data = b64url_decode(client_data_json)
    except Exception as exc:
        raise ValueError("Registration response is not valid "
                         "base64url.") from exc
    # The challenge is inside clientDataJSON; consume it first so a
    # replayed response cannot be verified twice.
    try:
        client_data_obj = json.loads(client_data.decode("utf-8"))
        challenge = client_data_obj.get("challenge", "")
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise ValueError("clientDataJSON is not valid JSON.") from exc
    if not _take_challenge(challenge, username, "register"):
        raise ValueError("Challenge is missing, expired or already "
                         "used. Start registration again.")
    _check_client_data(client_data, "webauthn.create", challenge,
                       request)
    try:
        att_obj, _ = cbor_decode(attestation)
    except CBORError as exc:
        raise ValueError("Attestation object is not valid CBOR.") from exc
    if not isinstance(att_obj, dict):
        raise ValueError("Attestation object is not a map.")
    fmt = att_obj.get("fmt")
    auth_data = att_obj.get("authData")
    att_stmt = att_obj.get("attStmt") or {}
    if not isinstance(auth_data, bytes):
        raise ValueError("Attestation object has no authenticator data.")
    rp_id = rp_id_for(request)
    parsed = _parse_auth_data(auth_data, rp_id)
    if parsed["credential_id"] is None or parsed["cose_key"] is None:
        raise ValueError("No credential was created.")
    alg, spki = _cose_public_key(parsed["cose_key"])
    if fmt == "none":
        if att_stmt:
            raise ValueError("Attestation format 'none' must have an "
                             "empty attestation statement.")
    elif fmt == "packed":
        # Self-attestation only: verify the signature with the
        # credential's own public key. Certificate chains (x5c)
        # are not accepted.
        if "x5c" in att_stmt:
            raise ValueError("Attestation certificates are not "
                             "supported; use attestation 'none'.")
        sig = att_stmt.get("sig")
        if not isinstance(sig, bytes):
            raise ValueError("Packed attestation has no signature.")
        signed = auth_data + hashlib.sha256(client_data).digest()
        if not _verify_signature(spki, alg, signed, sig):
            raise ValueError("Packed attestation signature is invalid.")
    else:
        raise ValueError(f"Attestation format {fmt!r} is not "
                         "supported.")
    transports = payload.get("transports") or []
    if not isinstance(transports, list):
        transports = []
    return {
        "credential_id": b64url_encode(parsed["credential_id"]),
        "algorithm": alg,
        "public_key_spki_b64": base64.b64encode(spki).decode("ascii"),
        "transports": [str(t) for t in transports],
    }


# ------------------------------------------------------------------
# Authentication.
# ------------------------------------------------------------------

def authentication_options(username: str, credential_ids: list,
                           request) -> dict:
    """Options for navigator.credentials.get()."""
    rp_id = rp_id_for(request)
    challenge = new_challenge(username, "login")
    return {
        "challenge": challenge,
        "rpId": rp_id,
        "allowCredentials": [
            {"type": "public-key", "id": cred_id}
            for cred_id in credential_ids
        ],
        "userVerification": "preferred",
        "timeout": 60000,
    }


def verify_authentication(username: str, credential: dict,
                          payload: dict, request) -> int:
    """Verify a navigator.credentials.get() response against a
    stored credential row (dict with credential_id, public_key,
    algorithm, sign_count).

    Returns the new sign counter on success; raises ValueError on
    any failure.
    """
    response = payload.get("response") or {}
    authenticator_data = response.get("authenticatorData")
    client_data_json = response.get("clientDataJSON")
    signature = response.get("signature")
    if not authenticator_data or not client_data_json or not signature:
        raise ValueError("Incomplete authentication response.")
    try:
        auth_data = b64url_decode(authenticator_data)
        client_data = b64url_decode(client_data_json)
        sig = b64url_decode(signature)
    except Exception as exc:
        raise ValueError("Authentication response is not valid "
                         "base64url.") from exc
    try:
        client_data_obj = json.loads(client_data.decode("utf-8"))
        challenge = client_data_obj.get("challenge", "")
    except (json.JSONDecodeError, UnicodeDecodeError) as exc:
        raise ValueError("clientDataJSON is not valid JSON.") from exc
    if not _take_challenge(challenge, username, "login"):
        raise ValueError("Challenge is missing, expired or already "
                         "used. Start sign-in again.")
    _check_client_data(client_data, "webauthn.get", challenge, request)
    rp_id = rp_id_for(request)
    parsed = _parse_auth_data(auth_data, rp_id)
    # Clone detection: an authenticator's counter must only go up.
    # (A counter of 0 means the authenticator does not count.)
    stored_count = credential.get("sign_count") or 0
    new_count = parsed["counter"]
    if (stored_count != 0 and new_count != 0
            and new_count <= stored_count):
        raise ValueError("Authenticator counter did not increase — "
                         "the credential may be cloned.")
    try:
        spki = base64.b64decode(credential["public_key"])
    except Exception as exc:
        raise ValueError("Stored public key is corrupted.") from exc
    signed = auth_data + hashlib.sha256(client_data).digest()
    if not _verify_signature(spki, credential["algorithm"], signed,
                             sig):
        raise ValueError("Biometric signature is invalid.")
    return new_count if new_count > stored_count else stored_count


def public_key_created_at() -> str:
    return datetime.now(timezone.utc).isoformat()
