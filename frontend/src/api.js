/* VAULT React app v3.0.0 — API client.
   Talks to the FastAPI backend on the same origin. The JWT lives in
   localStorage (fv_token) and is sent as a Bearer token. */
let token = localStorage.getItem("fv_token") || "";
let currentUser = localStorage.getItem("fv_user") || "";

export function getToken() { return token; }
export function getUser() { return currentUser; }

export function setSession(username, accessToken) {
  token = accessToken;
  currentUser = username;
  localStorage.setItem("fv_token", token);
  localStorage.setItem("fv_user", username);
}

export function clearSession() {
  token = "";
  currentUser = "";
  localStorage.removeItem("fv_token");
  localStorage.removeItem("fv_user");
}

export async function api(path, opts = {}) {
  const res = await fetch(path, {
    ...opts,
    headers: {
      ...(opts.headers || {}),
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || ("Request failed: " + res.status));
  }
  return data;
}

/* Raw fetch (for downloads and the avatar image, which are not JSON). */
export function authedFetch(path, opts = {}) {
  return fetch(path, {
    ...opts,
    headers: {
      ...(opts.headers || {}),
      ...(token ? { Authorization: "Bearer " + token } : {}),
    },
  });
}
