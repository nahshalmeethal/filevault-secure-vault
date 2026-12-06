/* FileVault web app v2.2.0 — talks to the FastAPI backend on the same origin.
   Features: JWT login + optional TOTP 2FA (off by default), file
   versions, share links, live sync over WebSocket, client-side
   WebCrypto encryption (default), multi-file upload, per-user
   appearance customization, username/password rules, and the
   built-in "Are you human?" check. */
const $ = (id) => document.getElementById(id);
let token = localStorage.getItem("fv_token") || "";
let currentUser = localStorage.getItem("fv_user") || "";
let pending2faUser = "";
let pending2faChallenge = "";
let ws = null;
let queue = []; // files waiting to upload: {file, status}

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
  loadAppearanceFromServer();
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

/* --- Appearance / customization (v2.2.0) ---
   Defaults = the black/minimal FileVault look. Saved per user on
   the server; a localStorage copy applies before login. */
const DEFAULT_APPEARANCE = {
  theme: "dark", accent: "#5b8cff", app_name: "FileVault",
  welcome_message: "AES-256-GCM encrypted file vault — your files, your password.",
  density: "comfortable",
};
const ACCENTS = ["#5b8cff", "#22c55e", "#f59e0b", "#ef4444", "#a855f7", "#ec4899"];
let appearance = { ...DEFAULT_APPEARANCE };
try {
  appearance = { ...DEFAULT_APPEARANCE,
    ...JSON.parse(localStorage.getItem("fv_appearance") || "{}") };
} catch { /* corrupted saved look — fall back to defaults */ }

function applyAppearance(a) {
  appearance = { ...DEFAULT_APPEARANCE, ...a };
  const root = document.documentElement;
  // Theme: "system" follows the OS; dark/light force one.
  let theme = appearance.theme;
  if (theme === "system") {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light" : "dark";
  }
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-density", appearance.density);
  root.style.setProperty("--accent", appearance.accent);
  document.title = appearance.app_name + " — Secure File Vault";
  $("appTitle").textContent = "🔐 " + appearance.app_name;
  $("welcomeMsg").textContent = appearance.welcome_message;
  $("themeSelect").value = appearance.theme;
  $("densitySelect").value = appearance.density;
  $("appNameInput").value = appearance.app_name;
  $("welcomeInput").value = appearance.welcome_message;
  $("accentInput").value = appearance.accent;
  document.querySelectorAll("#swatches .swatch").forEach((el) => {
    el.classList.toggle("selected",
      el.dataset.color.toLowerCase() === appearance.accent.toLowerCase());
  });
  localStorage.setItem("fv_appearance", JSON.stringify(appearance));
}
function buildSwatches() {
  const box = $("swatches");
  box.innerHTML = "";
  ACCENTS.forEach((color) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "swatch"; b.dataset.color = color;
    b.style.background = color; b.title = color;
    b.onclick = () => applyAppearance({ ...appearance, accent: color });
    box.append(b);
  });
}
async function loadAppearanceFromServer() {
  if (!token) return;
  try {
    const saved = await api("/api/settings/appearance");
    applyAppearance(saved);
  } catch { /* server look unavailable — keep the local copy */ }
}
async function saveAppearance() {
  try {
    const saved = await api("/api/settings/appearance", {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appearance),
    });
    applyAppearance(saved);
    $("customMsg").textContent = "Saved — your look is stored on your account.";
  } catch (e) { $("customMsg").textContent = e.message; }
}

/* --- Password checklist (live) + username availability (v2.2.0) --- */
function passwordRules(pw) {
  return {
    length: pw.length >= 8,
    letter: /[A-Za-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[!@#$%^&*_\-+=]/.test(pw),
  };
}
function tickChecklist(listId, pw) {
  const rules = passwordRules(pw);
  document.querySelectorAll(`#${listId} li`).forEach((li) => {
    li.classList.toggle("done", !!rules[li.dataset.rule]);
  });
}
let availTimer = null;
async function checkUsername() {
  const name = $("username").value.trim();
  if (name.length < 3) { $("userAvail").textContent = ""; return; }
  try {
    const out = await api("/api/auth/username-available?username="
      + encodeURIComponent(name));
    $("userAvail").textContent = out.available
      ? "✓ " + out.username + " is available"
      : "✗ " + (out.reason || "Username is not available.");
  } catch { /* availability is a hint, not a blocker */ }
}

/* --- "Are you human?" (v2.2.0) --- */
let humanChallengeId = "";
async function fetchHumanChallenge() {
  try {
    const out = await api("/api/auth/human-challenge");
    humanChallengeId = out.challenge_id;
    $("humanQuestion").textContent = out.question;
    $("humanAnswer").value = "";
    $("humanBox").classList.remove("hidden");
  } catch { /* challenge unavailable — server will say so */ }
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

/* --- Auth + optional 2FA (Enhancement 4, optional since v2.2.0) --- */
async function doAuth(mode) {
  const username = $("username").value.trim();
  const password = $("password").value;
  $("authError").textContent = "";
  $("twoFaBox").classList.add("hidden");
  try {
    if (mode === "register") {
      if (!humanChallengeId) await fetchHumanChallenge();
      await api("/api/auth/register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username, password,
          challenge_id: humanChallengeId,
          human_answer: $("humanAnswer").value.trim(),
          website: $("honeypot").value, // honeypot — humans leave it empty
        }),
      });
      // Registration worked — clear the challenge and log straight in.
      humanChallengeId = "";
      $("humanBox").classList.add("hidden");
    }
    const out = await api("/api/auth/login", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username, password,
        challenge_id: humanChallengeId || undefined,
        human_answer: $("humanAnswer").value.trim() || undefined,
      }),
    });
    if (out.requires_2fa) {
      // Password passed; the server gave a 5-minute challenge token.
      // The JWT only arrives after the second factor.
      pending2faUser = username;
      pending2faChallenge = out.challenge_token || "";
      $("twoFaBox").classList.remove("hidden");
      return;
    }
    finishLogin(username, out.access_token);
  } catch (e) {
    $("authError").textContent = e.message;
    // Server asked for a human check (e.g. too many failed logins):
    // show the box so the next attempt includes an answer.
    if (/human/i.test(e.message)) fetchHumanChallenge();
    if (mode === "register") fetchHumanChallenge();
  }
}
async function do2faLogin() {
  const code = $("twoFaCode").value.trim();
  $("twoFaError").textContent = "";
  try {
    const body = { challenge_token: pending2faChallenge || undefined,
                   username: pending2faUser };
    if (/^\d{6}$/.test(code)) body.code = code;
    else body.backup_code = code;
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
    const st = await api("/api/auth/2fa/status");
    $("twoFaStatus").textContent = st.totp_enabled
      ? "2FA is ON for your account — login asks for a code after your password."
      : "2FA is off. Turn it on for extra protection — or leave it off, your account works fine without it.";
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
  const password = prompt("Your account password to turn off 2FA (leave blank to use an authenticator code instead):");
  if (password === null) return;
  try {
    const body = password
      ? { password }
      : { code: prompt("Authenticator code to turn off 2FA:") || "" };
    await api("/api/auth/2fa/disable", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    refresh2faStatus();
  } catch (e) { alert(e.message); }
}
async function changePassword() {
  const out = $("pwChangeMsg");
  out.textContent = "";
  try {
    await api("/api/auth/change-password", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        current_password: $("currentPassword").value,
        new_password: $("newPassword").value,
      }),
    });
    out.textContent = "Password changed.";
    $("currentPassword").value = ""; $("newPassword").value = "";
  } catch (e) { out.textContent = e.message; }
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

/* --- Multi-file upload (v2.2.0) ---
   Pick many files at once or drop many at once (mixed types in one
   drop are fine). They queue up with name/size/type and a remove
   button each; one "Upload all" sends them in a single request to
   /api/files/upload-many, and each file reports done/failed on its
   own — one failure never stops the others. */
function fmtSize(n) {
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
  return (n / 1024 / 1024).toFixed(1) + " MB";
}
function renderQueue() {
  const list = $("queueList");
  list.innerHTML = "";
  queue.forEach((item, i) => {
    const li = document.createElement("li");
    const name = document.createElement("span");
    name.className = "name"; name.textContent = item.file.name;
    const meta = document.createElement("span");
    meta.className = "meta";
    meta.textContent = `${fmtSize(item.file.size)} · ${item.file.type || "unknown type"} · ${item.status}`;
    const rm = document.createElement("button");
    rm.textContent = "✕ Remove"; rm.className = "ghost";
    rm.onclick = () => { queue.splice(i, 1); renderQueue(); };
    li.append(name, meta, rm);
    list.append(li);
  });
  if (!queue.length) {
    list.innerHTML = "<li class='muted'>No files queued — pick or drop some above.</li>";
  }
}
function addToQueue(files) {
  for (const f of files) queue.push({ file: f, status: "queued" });
  renderQueue();
}
async function uploadAll() {
  const password = $("filePassword").value;
  $("uploadError").textContent = "";
  if (!queue.length) { $("uploadError").textContent = "Choose files first."; return; }
  if (password.length < 8) { $("uploadError").textContent = "File password must be at least 8 characters."; return; }
  queue.forEach((item) => { item.status = "uploading…"; });
  renderQueue();
  try {
    const fd = new FormData();
    for (const item of queue) {
      let payload = item.file;
      if ($("clientEncrypt").checked) {
        const plain = new Uint8Array(await item.file.arrayBuffer());
        payload = new Blob([await encryptInBrowser(plain, password)],
                           { type: item.file.type });
      }
      fd.append("files", payload, item.file.name);
    }
    fd.append("password", password);
    fd.append("label", $("label").value);
    fd.append("category", $("category").value);
    fd.append("notes", $("notes").value);
    fd.append("client_encrypted", $("clientEncrypt").checked ? "true" : "false");
    const out = await api("/api/files/upload-many", { method: "POST", body: fd });
    const byName = new Map(out.results.map((r) => [r.filename, r]));
    queue.forEach((item) => {
      const r = byName.get(item.file.name);
      item.status = r && r.status === "ok" ? "✓ done" : "✗ failed: " + (r ? r.detail : "unknown");
    });
    renderQueue();
    queue = queue.filter((item) => item.status.startsWith("✗"));
    renderQueue();
    $("filePassword").value = ""; $("fileInput").value = "";
    if (out.failed) $("uploadError").textContent = out.failed + " file(s) failed — they are still queued, fix and retry.";
    refreshList();
  } catch (e) {
    queue.forEach((item) => { item.status = "✗ failed: " + e.message; });
    renderQueue();
    $("uploadError").textContent = e.message;
  }
}

/* --- Wire up --- */
$("loginBtn").onclick = () => doAuth("login");
$("registerBtn").onclick = () => doAuth("register");
$("twoFaBtn").onclick = do2faLogin;
$("logoutBtn").onclick = () => {
  token = ""; currentUser = "";
  localStorage.removeItem("fv_token"); localStorage.removeItem("fv_user");
  showAuth();
};
$("uploadBtn").onclick = uploadAll;
$("search").oninput = refreshList;
$("twoFaSetupBtn").onclick = setup2fa;
$("twoFaEnableBtn").onclick = enable2fa;
$("twoFaDisableBtn").onclick = disable2fa;
$("changePwBtn").onclick = changePassword;
$("password").oninput = (e) => tickChecklist("pwChecklist", e.target.value);
$("newPassword").oninput = (e) => tickChecklist("newPwChecklist", e.target.value);
$("username").oninput = () => { clearTimeout(availTimer); availTimer = setTimeout(checkUsername, 400); };
$("humanRefreshBtn").onclick = fetchHumanChallenge;
$("themeSelect").onchange = (e) => applyAppearance({ ...appearance, theme: e.target.value });
$("densitySelect").onchange = (e) => applyAppearance({ ...appearance, density: e.target.value });
$("accentInput").oninput = (e) => applyAppearance({ ...appearance, accent: e.target.value });
$("appNameInput").oninput = (e) => applyAppearance({ ...appearance, app_name: e.target.value || "FileVault" });
$("welcomeInput").oninput = (e) => applyAppearance({ ...appearance, welcome_message: e.target.value });
$("saveCustomBtn").onclick = saveAppearance;
$("resetCustomBtn").onclick = async () => {
  applyAppearance({ ...DEFAULT_APPEARANCE });
  await saveAppearance();
  $("customMsg").textContent = "Reset to the default FileVault look.";
};
window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", () => {
  if (appearance.theme === "system") applyAppearance(appearance);
});
$("fileInput").onchange = (e) => { addToQueue(e.target.files); e.target.value = ""; };
const dz = $("dropzone");
dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("over"); });
dz.addEventListener("dragleave", () => dz.classList.remove("over"));
dz.addEventListener("drop", (e) => {
  e.preventDefault(); dz.classList.remove("over");
  if (e.dataTransfer.files.length) addToQueue(e.dataTransfer.files);
});
buildSwatches();
applyAppearance(appearance);
renderQueue();
if (token && currentUser) showVault(); else showAuth();
