/* VAULT React app v3.0.0 — browser biometric unlock (WebAuthn).
   Fingerprint / Face ID via navigator.credentials. Password login
   always keeps working: this module only runs when the browser
   actually supports WebAuthn, and the UI hides the option when it
   does not. No biometric data ever leaves the device — the server
   only ever sees a public key. */

export function webauthnSupported() {
  return typeof window !== "undefined"
    && !!window.PublicKeyCredential
    && !!navigator.credentials
    && typeof navigator.credentials.create === "function"
    && typeof navigator.credentials.get === "function";
}

/* True when this device has a platform authenticator (fingerprint
   reader, Face ID, Windows Hello…). Resolves false on browsers
   that cannot tell, so the button hides gracefully. */
export async function platformAuthenticatorAvailable() {
  if (!webauthnSupported()) return false;
  try {
    if (typeof window.PublicKeyCredential
        .isUserVerifyingPlatformAuthenticatorAvailable === "function") {
      return await window.PublicKeyCredential
        .isUserVerifyingPlatformAuthenticatorAvailable();
    }
  } catch { /* fall through — treat as unavailable */ }
  return false;
}

function b64urlToBytes(value) {
  const s = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = s + "=".repeat((4 - (s.length % 4)) % 4);
  const bin = atob(padded);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function bytesToB64url(bytes) {
  let bin = "";
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  for (let i = 0; i < arr.length; i++) bin += String.fromCharCode(arr[i]);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/* Register a new passkey for the logged-in user (Settings >
   Security). Returns the credential id. */
export async function registerPasskey(api) {
  const options = await api("/api/auth/webauthn/register/options", {
    method: "POST",
  });
  const publicKey = {
    challenge: b64urlToBytes(options.challenge),
    rp: options.rp,
    user: {
      id: b64urlToBytes(options.user.id),
      name: options.user.name,
      displayName: options.user.displayName,
    },
    pubKeyCredParams: options.pubKeyCredParams,
    authenticatorSelection: options.authenticatorSelection,
    timeout: options.timeout,
    attestation: options.attestation,
  };
  const credential = await navigator.credentials.create({ publicKey });
  const response = credential.response;
  const transports = typeof response.getTransports === "function"
    ? response.getTransports() : [];
  const out = await api("/api/auth/webauthn/register/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: credential.id,
      rawId: bytesToB64url(credential.rawId),
      type: credential.type,
      transports,
      response: {
        attestationObject: bytesToB64url(response.attestationObject),
        clientDataJSON: bytesToB64url(response.clientDataJSON),
      },
    }),
  });
  return out.credential_id;
}

/* Log in with a passkey. Returns the server's login response:
   {access_token} or {requires_2fa, challenge_token}. */
export async function loginWithPasskey(api, username) {
  const options = await api("/api/auth/webauthn/login/options", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username }),
  });
  const publicKey = {
    challenge: b64urlToBytes(options.challenge),
    rpId: options.rpId,
    allowCredentials: (options.allowCredentials || []).map((c) => ({
      type: c.type,
      id: b64urlToBytes(c.id),
    })),
    userVerification: options.userVerification,
    timeout: options.timeout,
  };
  const assertion = await navigator.credentials.get({ publicKey });
  const response = assertion.response;
  return api("/api/auth/webauthn/login/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: assertion.id,
      rawId: bytesToB64url(assertion.rawId),
      type: assertion.type,
      response: {
        authenticatorData: bytesToB64url(response.authenticatorData),
        clientDataJSON: bytesToB64url(response.clientDataJSON),
        signature: bytesToB64url(response.signature),
        userHandle: response.userHandle
          ? bytesToB64url(response.userHandle) : null,
      },
    }),
  });
}
