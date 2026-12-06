"""Cryptography helpers for FileVault.

File encryption: AES-256-GCM with a per-file key derived from the
user-supplied file password via PBKDF2-HMAC-SHA256.

Stored blob layout (all binary, concatenated):
    [ salt (16 bytes) | nonce (12 bytes) | ciphertext + GCM tag ]

The file password is never stored. If it is forgotten, the file
cannot be recovered — by design.

Secure deletion overwrites the blob with random bytes before
removing it, so the ciphertext is not recoverable from disk.
"""
import os
import secrets

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

from .config import FILE_PBKDF2_ITERATIONS

SALT_BYTES = 16
NONCE_BYTES = 12


def derive_file_key(password: str, salt: bytes) -> bytes:
    """Derive a 256-bit key from a file password and salt."""
    kdf = PBKDF2HMAC(
        algorithm=hashes.SHA256(),
        length=32,
        salt=salt,
        iterations=FILE_PBKDF2_ITERATIONS,
    )
    return kdf.derive(password.encode("utf-8"))


def encrypt_file_bytes(plaintext: bytes, password: str) -> bytes:
    """Encrypt bytes. Returns salt + nonce + ciphertext/tag."""
    salt = secrets.token_bytes(SALT_BYTES)
    nonce = secrets.token_bytes(NONCE_BYTES)
    key = derive_file_key(password, salt)
    ciphertext = AESGCM(key).encrypt(nonce, plaintext, None)
    return salt + nonce + ciphertext


def decrypt_file_bytes(blob: bytes, password: str) -> bytes:
    """Decrypt a blob produced by encrypt_file_bytes.

    Raises ValueError if the password is wrong or the blob was
    tampered with (GCM authentication tag verification fails).
    """
    if len(blob) < SALT_BYTES + NONCE_BYTES + 16:
        raise ValueError("Encrypted blob is too short or corrupted.")
    salt = blob[:SALT_BYTES]
    nonce = blob[SALT_BYTES:SALT_BYTES + NONCE_BYTES]
    ciphertext = blob[SALT_BYTES + NONCE_BYTES:]
    key = derive_file_key(password, salt)
    try:
        return AESGCM(key).decrypt(nonce, ciphertext, None)
    except Exception as exc:  # InvalidTag and friends
        raise ValueError(
            "Wrong file password, or the file was tampered with."
        ) from exc


def secure_delete(path: str) -> None:
    """Overwrite a file with random bytes, then delete it."""
    try:
        size = os.path.getsize(path)
        with open(path, "r+b") as f:
            f.write(secrets.token_bytes(size))
            f.flush()
            os.fsync(f.fileno())
    except FileNotFoundError:
        return
    os.remove(path)
