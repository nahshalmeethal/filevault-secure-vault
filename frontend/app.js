/* FileVault PWA — talks to the FastAPI backend on the same origin. */
const $ = (id) => document.getElementById(id);
let token = localStorage.getItem("fv_token") || "";
let currentUser = localStorage.getItem("fv_user") || "";

function showAuth() {
  $("authCard").classList.remove("hidden");
  $("vaultCard").classList.add("hidden");
  $("userbar").classList.add("hidden");
}
function showVault() {
  $("authCard").classList.add("hidden");
  $("vaultCard").classList.remove("hidden");
  $("userbar").classList.remove("hidden");
  $("whoami").textContent = "Signed in as " + currentUser;
  refreshList();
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
async function doAuth(mode) {
  const username = $("username").value.trim();
  const password = $("password").value;
  $("authError").textContent = "";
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
    token = out.access_token; currentUser = username;
    localStorage.setItem("fv_token", token);
    localStorage.setItem("fv_user", username);
    showVault();
  } catch (e) { $("authError").textContent = e.message; }
}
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
      meta.textContent = `${(f.size / 1024).toFixed(1)} KB · ${f.category || "—"} · ${f.label || ""} · ${String(f.created_at || "").slice(0, 10)}`;
      const dl = document.createElement("button"); dl.textContent = "⬇ Download";
      dl.onclick = () => downloadFile(f);
      const del = document.createElement("button"); del.textContent = "🗑 Delete"; del.className = "danger";
      del.onclick = async () => {
        if (!confirm("Securely delete " + f.filename + "?")) return;
        await api("/api/files/" + f.file_id, { method: "DELETE" });
        refreshList();
      };
      li.append(name, meta, dl, del);
      list.append(li);
    });
    if (!files.length) list.innerHTML = "<li class='muted'>No files yet — upload your first one above.</li>";
  } catch (e) { $("listError").textContent = e.message; }
}
async function downloadFile(f) {
  const password = prompt("File password for " + f.filename + ":");
  if (password === null) return;
  const res = await fetch("/api/files/" + f.file_id + "/download", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) { alert("Download failed: " + (await res.json().catch(() => ({}))).detail); return; }
  const blob = await res.blob();
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = f.filename; a.click();
  URL.revokeObjectURL(a.href);
}
async function upload() {
  const file = $("fileInput").files[0];
  const password = $("filePassword").value;
  $("uploadError").textContent = "";
  if (!file) { $("uploadError").textContent = "Choose a file first."; return; }
  if (password.length < 8) { $("uploadError").textContent = "File password must be at least 8 characters."; return; }
  const fd = new FormData();
  fd.append("file", file); fd.append("password", password);
  fd.append("label", $("label").value); fd.append("category", $("category").value);
  fd.append("notes", $("notes").value);
  try {
    await api("/api/files/upload", { method: "POST", body: fd });
    $("filePassword").value = ""; $("fileInput").value = "";
    refreshList();
  } catch (e) { $("uploadError").textContent = e.message; }
}
$("loginBtn").onclick = () => doAuth("login");
$("registerBtn").onclick = () => doAuth("register");
$("logoutBtn").onclick = () => {
  token = ""; currentUser = "";
  localStorage.removeItem("fv_token"); localStorage.removeItem("fv_user");
  showAuth();
};
$("uploadBtn").onclick = upload;
$("search").oninput = refreshList;
const dz = $("dropzone");
dz.addEventListener("dragover", (e) => { e.preventDefault(); dz.classList.add("over"); });
dz.addEventListener("dragleave", () => dz.classList.remove("over"));
dz.addEventListener("drop", (e) => {
  e.preventDefault(); dz.classList.remove("over");
  if (e.dataTransfer.files.length) $("fileInput").files = e.dataTransfer.files;
});
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("/sw.js").catch(() => {});
}
if (token && currentUser) showVault(); else showAuth();
