/* FileVault web app v2.1.0 — talks to the FastAPI backend on the same origin.
   Features: JWT login + TOTP 2FA, file versions, share links, live sync
   over WebSocket, and optional client-side WebCrypto encryption. */
const $ = (id) => document.getElementById(id);
let token = localStorage.getItem("fv_token") || "";
let currentUser = localStorage.getItem("fv_user") || "";
let pending2faUser = "";
let ws = null;

function showAuth() {
  $("authCard").classList.remove("hidden");
  $("vaultCard").classList.add("hidden");
  $("userbar").classList.add("hidden");
  if (ws) { ws.close(); ws = null; }
}
function showVault() {
  $("authCard").classList.add("hidden");
  $("vaultCard").classList.remove("hidden");
  $("userbar").classList.remove("hidden");
  $("whoami").textContent = "Signed in as " + currentUser;
  refreshList();
  refreshAudit();
  refresh2faStatus();
  connectLive();
}
async function api(path, opts = {}) {
  const res = await fetch(path, {
    ...opts,
    headers: { ...(opts.headers || {}),
      ...(token ? { Authorization: "Bearer " + token } : {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || ("Request failed: " + res.status));
  return data;
}

/* --- Live sync (Enhancement 6) --- */
function connectLive() {
  if (!("WebSocket" in window) || !token) return;
  ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://")
    + location.host + "/ws?token=" + encodeURIComponent(token));
  ws.onmessage = (e) => {
    try {
      const msg = JSON.parse(e.data);
      if (msg.type === "file_changed") {
        $("listError").textContent =
          "Live update: " + msg.action + " — " + (msg.filename || "");
        refreshList();
      }
    } catch { /* ignore bad messages */ }
  };
  ws.onclose = () => { $("liveDot").textContent = "○ offline"; };
  ws.onopen = () => { $("liveDot").textContent = "● live"; };
}

/* --- Auth + 2FA (Enhancement 4) --- */
async function doAuth(mode) {
  const username = $("username").value.trim();
  const password = $("password").value;
  $("authError").textContent = "";
  $("twoFaBox").classList.add("hidden");
  try {
    if (mode === "register") {
      await api("/api/auth/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
    }
    const out = await api("/api/auth/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (out.requires_2fa) {
      pending2faUser = username;
      $("twoFaBox").classList.remove("hidden");
      return;
    }
    finishLogin(username, out.access_token);
  } catch (e) { $("authError").textContent = e.message; }
}
async function do2faLogin() {
  const code = $("twoFaCode").value.trim();
  $("twoFaError").textContent = "";
  try {
    const body = /^\d{6}$/.test(code)
      ? { username: pending2faUser, code }
      : { username: pending2faUser, backup_code: code };
    const out = await api("/api/auth/login/2fa", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    finishLogin(pending2faUser, out.access_token);
  } catch (e) { $("twoFaError").textContent = e.message; }
}
function finishLogin(username, accessToken) {
  token = accessToken; currentUser = username;
  localStorage.setItem("fv_token", token);
  localStorage.setItem("fv_user", username);
  showVault();
}
async function refresh2faStatus() {
  try {
    const me = await api("/api/auth/me");
    $("twoFaStatus").textContent = me.totp_enabled
      ? "2FA is ON for your account."
      : "2FA is off. Turn it on for extra protection.";
  } catch { $("twoFaStatus").textContent = "Could not load 2FA status."; }
}
async function setup2fa() {
  try {
    const out = await api("/api/auth/2fa/setup", { method: "POST" });
    $("twoFaSetupBox").classList.remove("hidden");
    $("twoFaSecret").textContent = out.secret;
    if (out.qr_png_base64) {
      $("twoFaQr").src = "data:image/png;base64," + out.qr_png_base64;
      $("twoFaQr").classList.remove("hidden");
    } else { $("twoFaQr").classList.add("hidden"); }
  } catch (e) { $("twoFaSetupError").textContent = e.message; }
}
async function enable2fa() {
  try {
    const out = await api("/api/auth/2fa/enable", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: $("twoFaEnableCode").value.trim() }),
    });
    $("twoFaBackup").textContent = "Backup codes (save them now, each works once): "
      + out.backup_codes.join(", ");
    refresh2faStatus();
  } catch (e) { $("twoFaSetupError").textContent = e.message; }
}
async function disable2fa() {
  const password = prompt("Your account password to turn off 2FA:");
  if (password === null) return;
  try {
    await api("/api/auth/2fa/disable", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    refresh2faStatus();
  } catch (e) { alert(e.message); }
}

/* --- Client-side WebCrypto encryption (the DEFAULT since v2.1.0) ---
   The upload box has the checkbox ticked by default, so files are
   encrypted in the browser unless the user unticks it. */
/* Layout matches the server exactly: salt (16) | nonce (12) | ciphertext+tag,
   PBKDF2-HMAC-SHA256 200,000 iterations, AES-256-GCM. */
async function encryptInBrowser(plain, password) {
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
  out.set(salt, 0); out.set(nonce, 16); out.set(cipher, 28);
  return out;
}
async function decryptInBrowser(blob, password) {
  const enc = new TextEncoder();
  const salt = blob.slice(0, 16);
  const nonce = blob.slice(16, 28);
  const cipher = blob.slice(28);
  const keyMaterial = await crypto.subtle.importKey(
    "raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
  const key = await crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: 200000, hash: "SHA-256" },
    keyMaterial, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
  return await crypto.subtle.decrypt({ name: "AES-GCM", iv: nonce }, key, cipher);
}

/* --- Files --- */
async function refreshList() {
  try {
    const files = await api("/api/files");
    const q = ($("search").value || "").toLowerCase();
    const list = $("fileList");
    list.innerHTML = "";
    files.filter((f) => f.filename.toLowerCase().includes(q)).forEach((f) => {
      const li = document.createElement("li");
      const name = document.createElement("span");
      name.className = "name"; name.textContent = f.filename;
      const meta = document.createElement("span");
      meta.className = "meta";
      meta.textContent = `${(f.size / 1024).toFixed(1)} KB · ${f.category || "—"} · ${f.label || ""} · v${f.current_version} · ${String(f.created_at || "").slice(0, 10)}${f.client_encrypted ? " · 🔒 browser-encrypted" : ""}`;
      const dl = document.createElement("button"); dl.textContent = "⬇ Download";
      dl.onclick = () => downloadFile(f);
      const ver = document.createElement("button"); ver.textContent = "🕘 Versions";
      ver.className = "ghost";
      ver.onclick = () => showVersions(f);
      const sh = document.createElement("button"); sh.textContent = "🔗 Share";
      sh.className = "ghost";
      sh.onclick = () => shareFile(f);
      const del = document.createElement("button"); del.textContent = "🗑 Delete"; del.className = "danger";
      del.onclick = async () => {
        if (!confirm("Securely delete " + f.filename + " (all versions)?")) return;
        await api("/api/files/" + f.file_id, { method: "DELETE" });
        refreshList();
      };
      li.append(name, meta, dl, ver, sh, del);
      list.append(li);
    });
    if (!files.length) list.innerHTML = "<li class='muted'>No files yet — upload your first one above.</li>";
  } catch (e) { $("listError").textContent = e.message; }
}
async function downloadFile(f, version) {
  const password = prompt("File password for " + f.filename + ":");
  if (password === null) return;
  const path = version
    ? `/api/files/${f.file_id}/versions/${version}/download`
    : `/api/files/${f.file_id}/download`;
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) { alert("Download failed: " + (await res.json().catch(() => ({}))).detail); return; }
  let blob = await res.blob();
  if (res.headers.get("X-Client-Encrypted") === "true") {
    try {
      const plain = await decryptInBrowser(new Uint8Array(await blob.arrayBuffer()), password);
      blob = new Blob([plain]);
    } catch { alert("Wrong file password — browser decryption failed."); return; }
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = f.filename; a.click();
  URL.revokeObjectURL(a.href);
}
async function showVersions(f) {
  try {
    const versions = await api(`/api/files/${f.file_id}/versions`);
    const lines = versions.map((v) => `v${v.version} — ${(v.size / 1024).toFixed(1)} KB — ${String(v.created_at || "").slice(0, 10)}`).join("\n");
    const pick = prompt(`Versions of ${f.filename}:\n${lines}\n\nType a version number to download it, or "restore N" to make it current:`);
    if (pick === null) return;
    const m = pick.match(/restore\s+(\d+)/i);
    if (m) {
      await api(`/api/files/${f.file_id}/versions/${m[1]}/restore`, { method: "POST" });
      refreshList();
    } else if (/^\d+$/.test(pick.trim())) {
      downloadFile(f, Number(pick.trim()));
    }
  } catch (e) { alert(e.message); }
}
async function shareFile(f) {
  const filePassword = prompt("File password for " + f.filename + " (to create the share):");
  if (filePassword === null) return;
  const sharePassword = prompt("Share password for the link (at least 8 characters):");
  if (sharePassword === null) return;
  try {
    const out = await api(`/api/files/${f.file_id}/share`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: sharePassword, file_password: filePassword, expires_in_hours: 72 }),
    });
    prompt("Share link (copy it — it expires in 72 hours):", location.origin + out.url);
  } catch (e) { alert(e.message); }
}
async function refreshAudit() {
  try {
    const rows = await api("/api/files/audit");
    const list = $("auditList");
    list.innerHTML = "";
    rows.slice(0, 10).forEach((r) => {
      const li = document.createElement("li");
      li.textContent = `${String(r.timestamp || "").slice(0, 19).replace("T", " ")} · ${r.action}${r.detail ? " — " + r.detail : ""}`;
      list.append(li);
    });
    if (!rows.length) list.innerHTML = "<li class='muted'>No activity yet.</li>";
  } catch { /* audit is a bonus, ignore failures */ }
}
async function upload() {
  const file = $("fileInput").files[0];
  const password = $("filePassword").value;
  $("uploadError").textContent = "";
  if (!file) { $("uploadError").textContent = "Choose a file first."; return; }
  if (password.length < 8) { $("uploadError").textContent = "File password must be at least 8 characters."; return; }
  try {
    let payload = file;
    let clientEncrypted = false;
    if ($("clientEncrypt").checked) {
      const plain = new Uint8Array(await file.arrayBuffer());
      payload = new Blob([await encryptInBrowser(plain, password)]);
      clientEncrypted = true;
    }
    const fd = new FormData();
    fd.append("file", payload, file.name); fd.append("password", password);
    fd.append("label", $("label").value); fd.append("category", $("category").value);
    fd.append("notes", $("notes").value);
    fd.append("client_encrypted", clientEncrypted ? "true" : "false");
    await api("/api/files/upload", { method: "POST", body: fd });
    $("filePassword").value = ""; $("fileInput").value = "";
    refreshList();
  } catch (e) { $("uploadError").textContent = e.message; }
}
$("loginBtn").onclick = () => doAuth("login");
$("registerBtn").onclick = () => doAuth("register");
$("twoFaBtn").onclick = do2faLogin;
$("logoutBtn").onclick = () => {
  token = ""; currentUser = "";
  localStorage.removeItem("fv_token"); localStorage.removeItem("fv_user");
  showAuth();
};
$("uploadBtn").onclick = upload;
$("search").oninput = refreshList;
$("twoFaSetupBtn").onclick = setup2fa;
$("twoFaEnableBtn").onclick = enable2fa;
$("twoFaDisableBtn").onclick = disable2fa;
const dz = $("dropzone");
dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("over"); });
dz.addEventListener("dragleave", () => dz.classList.remove("over"));
dz.addEventListener("drop", (e) => {
  e.preventDefault(); dz.classList.remove("over");
  if (e.dataTransfer.files.length) $("fileInput").files = e.dataTransfer.files;
});
if (token && currentUser) showVault(); else showAuth();
