/* VAULT React app v3.0.0 — client-side WebCrypto encryption.
   The upload box has the checkbox ticked by default, so files are
   encrypted in the browser unless the user unticks it.
   Layout matches the server exactly: salt (16) | nonce (12) |
   ciphertext+tag, PBKDF2-HMAC-SHA256 200,000 iterations,
   AES-256-GCM. */
export async function encryptInBrowser(plain, password) {
  const enc = new TextEncoder();
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const nonce = crypto.getRandomValues(new Uint8Array(12));
  const keyMaterial = await crypto.subtle.importKey(
    "raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" },
    keyMaterial, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const cipher = new Uint8Array(await crypto.subtle.encrypt(
    { name: "AES-GCM", iv: nonce }, key, plain));
  const out = new Uint8Array(16 + 12 + cipher.length);
  out.set(salt, 0);
  out.set(nonce, 16);
  out.set(cipher, 28);
  return out;
}

export async function decryptInBrowser(blob, password) {
  const enc = new TextEncoder();
  const salt = blob.slice(0, 16);
  const nonce = blob.slice(16, 28);
  const cipher = blob.slice(28);
  const keyMaterial = await crypto.subtle.importKey(
    "raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" },
    keyMaterial, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  return await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: nonce }, key, cipher);
}
