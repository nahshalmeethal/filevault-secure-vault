/* VAULT React app v5.0.0 — one cohesive app shell.
   v5 combines the old menu + one-panel-at-a-time dashboard into
   a real app: sidebar navigation on desktop, bottom tab bar on
   mobile — Home / Files / Upload / Shared / Activity /
   Settings / About. One selection toolbar carries every bulk
   action (pin, category, copies, ZIP, CSV, delete), one file
   detail drawer carries every per-file action, and toasts +
   in-app dialogs replace browser prompt/confirm. Live sync
   over WebSocket refreshes the list in every open tab. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { api, authedFetch, getToken } from "./api";
import { FileDetail, FileItem, UploadPanel, fmtSize } from "./files";
import { SettingsPanel } from "./settings";
import { AppDialog, FEATURES, Icon, Shield, Toasts, fmtDate } from "./util";

const NAV = [
  ["home", "Home", "home"],
  ["all", "Files", "files"],
  ["upload", "Upload", "upload"],
  ["shared", "Shared", "share"],
  ["activity", "Activity", "activity"],
  ["settings", "Settings", "settings"],
  ["about", "About", "info"],
];

export function Dashboard({ username, appearance, applyAppearance, onLogout }) {
  const [panel, setPanel] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [live, setLive] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [files, setFiles] = useState([]);
  const [usage, setUsage] = useState(null);
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [listError, setListError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [category, setCategory] = useState("");
  const [viewMode, setViewMode] = useState(
    () => localStorage.getItem("fv_view") || "grid");
  const [selected, setSelected] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [shares, setShares] = useState(null);
  const [audit, setAudit] = useState(null);
  const [auditQuery, setAuditQuery] = useState("");
  const [toasts, setToasts] = useState([]);
  const [dialog, setDialog] = useState(null);
  const ws = useRef(null);
  const avatarUrlRef = useRef("");
  const toastId = useRef(0);

  const notify = useCallback((text, kind) => {
    const id = ++toastId.current;
    setToasts((t) => [...t.slice(-3), { id, text, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 4200);
  }, []);
  const dismissToast = useCallback((id) =>
    setToasts((t) => t.filter((x) => x.id !== id)), []);

  /* Promise-based in-app dialogs (no browser prompt/confirm). */
  const ask = useCallback((opts) => new Promise((resolve) => {
    setDialog({ ...opts, resolve });
  }), []);
  const closeDialog = useCallback((value) => {
    setDialog((d) => { if (d) d.resolve(value); return null; });
  }, []);
  const confirmAction = useCallback((opts) => ask(opts), [ask]);
  const promptAction = useCallback((opts) => ask(opts), [ask]);

  const refreshList = useCallback(async () => {
    setListError("");
    try {
      setFiles(await api("/api/files"));
    } catch (e) {
      setListError(e.message);
    }
    try {
      setUsage(await api("/api/files/usage"));
    } catch { /* usage is a nicety — the list still works */ }
    try {
      setInsights(await api("/api/files/insights"));
    } catch { /* insights are a nicety — the list still works */ }
    setLoading(false);
  }, []);

  const loadAvatar = useCallback(async () => {
    try {
      const res = await authedFetch("/api/settings/avatar");
      if (!res.ok) throw new Error("no avatar");
      const blob = await res.blob();
      if (avatarUrlRef.current) URL.revokeObjectURL(avatarUrlRef.current);
      const url = URL.createObjectURL(blob);
      avatarUrlRef.current = url;
      setAvatarUrl(url);
    } catch {
      setAvatarUrl("");
    }
  }, []);

  const loadShares = useCallback(async () => {
    try { setShares(await api("/api/files/shares")); }
    catch (e) { notify(e.message, "error"); setShares([]); }
  }, [notify]);

  const loadAudit = useCallback(async () => {
    try { setAudit(await api("/api/files/audit")); }
    catch (e) { notify(e.message, "error"); setAudit([]); }
  }, [notify]);

  /* Live sync: server broadcasts file_changed on any change. */
  useEffect(() => {
    const token = getToken();
    if (!("WebSocket" in window) || !token) return undefined;
    const socket = new WebSocket(
      (window.location.protocol === "https:" ? "wss://" : "ws://")
      + window.location.host + "/ws?token=" + encodeURIComponent(token));
    ws.current = socket;
    socket.onopen = () => setLive(true);
    socket.onclose = () => setLive(false);
    socket.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (msg.type === "file_changed") refreshList();
      } catch { /* ignore bad messages */ }
    };
    return () => { socket.close(); ws.current = null; };
  }, [refreshList]);

  useEffect(() => { refreshList(); loadAvatar(); }, [refreshList, loadAvatar]);
  useEffect(() => {
    if (panel === "shared") loadShares();
    if (panel === "activity") loadAudit();
    if (panel === "all" || panel === "home") refreshList();
  }, [panel, loadShares, loadAudit, refreshList]);

  useEffect(() => {
    function onDocClick(e) {
      if (menuOpen && !e.target.closest(".menu")) setMenuOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [menuOpen]);

  function go(next) {
    setPanel(next);
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }

  /* --- Selection + bulk actions (one toolbar) --- */
  function toggleSelect(fileId) {
    setSelected((s) => s.includes(fileId)
      ? s.filter((id) => id !== fileId)
      : [...s, fileId]);
  }
  function toggleSelectAll(visible) {
    const ids = visible.map((f) => f.file_id);
    const allTicked = ids.length > 0 && ids.every((id) => selected.includes(id));
    setSelected((s) => allTicked
      ? s.filter((id) => !ids.includes(id))
      : [...new Set([...s, ...ids])]);
  }

  async function downloadSelected() {
    if (!selected.length) return;
    const password = await promptAction({
      title: "Download selected (.zip)",
      body: "One file password is applied to all " + selected.length
        + " selected files. Files that will not decrypt with it are skipped and named.",
      input: { label: "File password", type: "password" },
      confirmLabel: "Download ZIP",
    });
    if (!password) return;
    try {
      const res = await authedFetch("/api/files/download-zip", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected, password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || ("Download failed: " + res.status));
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "vault-files.zip";
      a.click();
      URL.revokeObjectURL(url);
      const skipped = res.headers.get("X-Zip-Skipped");
      if (skipped) notify("Skipped (wrong password or browser-encrypted): " + skipped, "error");
      else notify("ZIP downloaded");
    } catch (e) { notify(e.message, "error"); }
  }

  async function exportCsv() {
    try {
      const res = await authedFetch("/api/files/export.csv");
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || ("Export failed: " + res.status));
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "vault-files.csv";
      a.click();
      URL.revokeObjectURL(url);
      notify("File list exported (.csv)");
    } catch (e) { notify(e.message, "error"); }
  }

  async function exportAuditCsv() {
    try {
      const res = await authedFetch("/api/files/audit.csv");
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail || ("Export failed: " + res.status));
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "vault-activity.csv";
      a.click();
      URL.revokeObjectURL(url);
      notify("Activity log exported (.csv)");
    } catch (e) { notify(e.message, "error"); }
  }

  async function pinSelected(pinned) {
    if (!selected.length) return;
    try {
      await api("/api/files/pin-many", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected, pinned }),
      });
      notify(pinned ? "Pin selected done" : "Unpin selected done");
      refreshList();
    } catch (e) { notify(e.message, "error"); }
  }

  async function setCategorySelected() {
    if (!selected.length) return;
    const value = await promptAction({
      title: "Set category",
      body: "Put all " + selected.length + " selected files in one category. Leave empty to clear it.",
      input: { label: "Category", placeholder: "e.g. Study", allowEmpty: true },
      confirmLabel: "Set category",
    });
    if (value === null) return;
    try {
      await api("/api/files/category-many", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected, category: value }),
      });
      notify(value ? "Category set to “" + value + "”" : "Category cleared");
      refreshList();
    } catch (e) { notify(e.message, "error"); }
  }

  async function setLabelSelected() {
    if (!selected.length) return;
    const value = await promptAction({
      title: "Set label",
      body: "Put the same label on all " + selected.length + " selected files. Leave empty to clear it.",
      input: { label: "Label", placeholder: "e.g. Semester 5", allowEmpty: true },
      confirmLabel: "Set label",
    });
    if (value === null) return;
    try {
      await api("/api/files/label-many", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected, label: value }),
      });
      notify(value ? "Label set to \u201c" + value + "\u201d" : "Label cleared");
      refreshList();
    } catch (e) { notify(e.message, "error"); }
  }

  async function duplicateSelected() {
    if (!selected.length) return;
    const ok = await confirmAction({
      title: "Make copies",
      body: "Make a copy of " + selected.length + " selected file"
        + (selected.length === 1 ? "" : "s")
        + "? Copies keep every version and the same file passwords.",
      confirmLabel: "Make copies",
    });
    if (!ok) return;
    try {
      await api("/api/files/duplicate-many", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected }),
      });
      notify("Copies made");
      refreshList();
    } catch (e) { notify(e.message, "error"); }
  }

  async function deleteSelected() {
    if (!selected.length) return;
    const ok = await confirmAction({
      title: "Delete selected",
      body: "Securely delete " + selected.length + " file"
        + (selected.length === 1 ? "" : "s")
        + " (all versions)? This cannot be undone.",
      confirmLabel: "Delete selected",
      danger: true,
    });
    if (!ok) return;
    let failed = 0;
    for (const fileId of selected) {
      try { await api("/api/files/" + fileId, { method: "DELETE" }); }
      catch { failed += 1; }
    }
    setSelected([]);
    if (failed) notify(failed + " file(s) could not be deleted — they are still listed.", "error");
    else notify("Selected files deleted");
    refreshList();
  }

  async function revokeShare(share) {
    const ok = await confirmAction({
      title: "Revoke this share link?",
      body: "Anyone with the link to " + (share.filename || "this file")
        + " loses access immediately.",
      confirmLabel: "Revoke",
      danger: true,
    });
    if (!ok) return;
    try {
      await api(`/api/files/${share.file_id}/shares/${encodeURIComponent(share.token)}`,
                { method: "DELETE" });
      notify("Share link revoked");
      loadShares();
    } catch (e) { notify(e.message, "error"); }
  }

  /* --- Derived lists --- */
  const recent = [...files]
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")))
    .slice(0, 6);
  const pinnedFiles = files.filter((f) => f.pinned);
  const query = search.trim().toLowerCase();
  const filtered = !query ? files : files.filter((f) =>
    [f.filename, f.label, f.category, f.notes]
      .some((v) => String(v || "").toLowerCase().includes(query)));
  const categories = [...new Set(files.map((f) =>
    String(f.category || "").trim()).filter(Boolean))].sort();
  const byCategory = !category ? filtered : filtered.filter((f) =>
    String(f.category || "").trim() === category);
  const sorted = [...byCategory].sort((a, b) => {
    if (!!a.pinned !== !!b.pinned) return a.pinned ? -1 : 1;
    if (sort === "oldest")
      return String(a.created_at || "").localeCompare(String(b.created_at || ""));
    if (sort === "name")
      return String(a.filename || "").localeCompare(String(b.filename || ""));
    if (sort === "name-desc")
      return String(b.filename || "").localeCompare(String(a.filename || ""));
    if (sort === "largest") return (b.size || 0) - (a.size || 0);
    if (sort === "smallest") return (a.size || 0) - (b.size || 0);
    return String(b.created_at || "").localeCompare(String(a.created_at || ""));
  });
  const detailFile = files.find((f) => f.file_id === detailId) || null;
  const catEntries = usage && usage.by_category
    ? Object.entries(usage.by_category).sort((a, b) => b[1].bytes - a[1].bytes)
    : [];
  const maxCatBytes = catEntries.length ? catEntries[0][1].bytes || 1 : 1;
  const auditShown = (audit || []).filter((r) =>
    !auditQuery.trim()
    || (r.action + " " + (r.detail || "")).toLowerCase()
      .includes(auditQuery.trim().toLowerCase()));

  const navButtons = (cls) => NAV.map(([id, label, icon]) => (
    <button key={id} type="button"
      className={cls + (panel === id ? " active" : "")}
      aria-current={panel === id ? "page" : undefined}
      onClick={() => go(id)}>
      <Icon name={icon} size={20} />
      <span>{label}</span>
      {id === "all" && files.length > 0 && <span className="navcount">{files.length}</span>}
    </button>
  ));

  return (
    <section id="view-dashboard" className="view appshell">
      <aside className="sidebar">
        <div className="brand">
          <Shield small />
          <span id="dashTitle">{appearance.app_name}</span>
        </div>
        <nav className="sidenav" aria-label="Main">{navButtons("navitem")}</nav>
        <div className="sidefoot">
          <span id="liveDot" className={live ? "livedot" : "livedot off"} title="Live sync">
            <span className="livedot-dot" />{live ? "live sync on" : "offline"}
          </span>
          <p className="muted small">VAULT v5.0.3 · AES-256-GCM</p>
        </div>
      </aside>

      <div className="appmain">
        <header className="topbar">
          <span className="brand mobilebrand">
            <Shield small />
            <span>{appearance.app_name}</span>
          </span>
          <span className="topgreet">
            {NAV.find(([id]) => id === panel)?.[1] || ""}
          </span>
          <div className="topright">
            <button type="button" className="ghost small uploadcta"
              onClick={() => go("upload")}>
              <Icon name="upload" size={16} /> Upload
            </button>
            {avatarUrl
              ? <img id="avatarImg" className="avatar" alt="Profile photo" src={avatarUrl} />
              : <span className="avatar initial" aria-hidden="true">
                  {String(username || "?").charAt(0).toUpperCase()}
                </span>}
            <div className="menu">
              <button
                id="menuBtn" type="button" className="ghost small"
                aria-haspopup="menu" aria-expanded={menuOpen}
                onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
              >
                {username}
              </button>
              {menuOpen && (
                <div id="menuDrop" className="menudrop" role="menu">
                  <button id="menuSettings" type="button" onClick={() => go("settings")}>Settings</button>
                  <button id="menuCustomize" type="button" onClick={() => go("settings")}>Customize</button>
                  <button id="menuAbout" type="button" onClick={() => go("about")}>About VAULT</button>
                  <button id="menuLogout" type="button" onClick={onLogout}>
                    <Icon name="logout" size={15} /> Log out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="dash">
          {panel === "home" && (
            <div id="panel-home" className="panel">
              <p className="num">Home</p>
              <h2>Welcome back, {username}.</h2>
              <p className="muted lede">{appearance.welcome_message}</p>
              {listError && <p className="error" role="alert">{listError}</p>}
              <div className="statgrid">
                <div className="statcard">
                  <span className="statnum">{usage ? usage.file_count : files.length}</span>
                  <span className="statlabel">Files in your vault</span>
                </div>
                <div className="statcard">
                  <span className="statnum">{usage ? fmtSize(usage.total_version_bytes) : "—"}</span>
                  <span className="statlabel">Encrypted storage (all versions)</span>
                </div>
                <div className="statcard">
                  <span className="statnum">{usage ? usage.total_versions : "—"}</span>
                  <span className="statlabel">Versions kept</span>
                </div>
                <div className="statcard">
                  <span className="statnum">{pinnedFiles.length}</span>
                  <span className="statlabel">Pinned files</span>
                </div>
              </div>

              <div className="quickrow">
                <button type="button" onClick={() => go("upload")}>
                  <Icon name="upload" size={17} /> Upload files
                </button>
                <button type="button" className="ghost" onClick={() => go("all")}>
                  <Icon name="files" size={17} /> Browse all files
                </button>
                <button type="button" className="ghost" onClick={() => go("shared")}>
                  <Icon name="share" size={17} /> Share links
                </button>
                <button type="button" className="ghost" onClick={() => go("settings")}>
                  <Icon name="shield" size={17} /> Security settings
                </button>
              </div>

              {catEntries.length > 0 && (
                <section className="homesection" aria-label="Storage by category">
                  <h3>Storage by category</h3>
                  {catEntries.map(([cat, info]) => (
                    <div key={cat} className="catbar">
                      <span className="catname">{cat}</span>
                      <span className="cattrack">
                        <span className="catfill"
                          style={{ width: Math.max(3, (info.bytes / maxCatBytes) * 100) + "%" }} />
                      </span>
                      <span className="catmeta">{info.files} · {fmtSize(info.bytes)}</span>
                    </div>
                  ))}
                </section>
              )}

              {insights && insights.file_count > 0 && (
                <section id="vaultInsights" className="homesection"
                  aria-label="Vault insights">
                  <h3>Vault insights</h3>
                  <ul className="insightlist">
                    {insights.largest_file && (
                      <li>Largest file: <strong>{insights.largest_file.filename}</strong>
                        {" "}({fmtSize(insights.largest_file.size)})</li>
                    )}
                    <li>{insights.uncategorised_count} file(s) have no category
                      {" "}and {insights.unlabelled_count} have no label</li>
                    <li>{insights.browser_encrypted_count} of {insights.file_count}
                      {" "}file(s) were encrypted in your browser</li>
                    <li>{insights.files_with_old_versions} file(s) keep old
                      {" "}versions using {fmtSize(insights.old_version_bytes)}</li>
                    <li>{insights.active_share_count} active share link(s)</li>
                  </ul>
                </section>
              )}

              {pinnedFiles.length > 0 && (
                <section className="homesection" aria-label="Pinned files">
                  <h3>Pinned</h3>
                  <ul className="filelist grid">
                    {pinnedFiles.map((f) => (
                      <FileItem key={f.file_id} f={f}
                        onOpen={(file) => setDetailId(file.file_id)} />
                    ))}
                  </ul>
                </section>
              )}

              <section id="panel-recent" className="homesection" aria-label="Recently added">
                <div className="sectionhead">
                  <h3>Recently added</h3>
                  <button type="button" className="ghost small" onClick={() => go("all")}>
                    See all
                  </button>
                </div>
                {loading && <p className="muted">Loading your vault…</p>}
                {!loading && !recent.length && (
                  <div className="empty">
                    <Icon name="lock" size={28} />
                    <p><strong>Your vault is empty.</strong></p>
                    <p className="muted">Upload your first file — it is encrypted before it is stored.</p>
                    <button type="button" onClick={() => go("upload")}>Upload a file</button>
                  </div>
                )}
                <ul id="recentList" className="filelist grid">
                  {recent.map((f) => (
                    <FileItem key={f.file_id} f={f}
                      onOpen={(file) => setDetailId(file.file_id)} />
                  ))}
                </ul>
              </section>
            </div>
          )}

          {panel === "upload" && (
            <UploadPanel appearance={appearance} notify={notify}
              onUploaded={refreshList} goFiles={() => go("all")} />
          )}

          {panel === "all" && (
            <div id="panel-all" className="panel">
              <div className="panelhead">
                <div>
                  <p className="num">Files</p>
                  <h2>Everything.</h2>
                </div>
                <button id="exportCsvBtn" type="button" className="ghost small" onClick={exportCsv}>
                  Export list (.csv)
                </button>
              </div>
              <div className="filetoolbar">
                <label className="searchwrap">
                  <Icon name="search" size={17} />
                  <input
                    id="search" type="search"
                    placeholder="Search by name, label, category or notes"
                    aria-label="Search by name, label, category or notes"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </label>
                <label className="sortrow" htmlFor="categorySelect">
                  Category
                  <select id="categorySelect" value={category}
                    onChange={(e) => setCategory(e.target.value)}>
                    <option value="">All categories</option>
                    {categories.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="sortrow" htmlFor="sortSelect">
                  Sort
                  <select id="sortSelect" value={sort}
                    onChange={(e) => setSort(e.target.value)}>
                    <option value="newest">Newest first</option>
                    <option value="oldest">Oldest first</option>
                    <option value="name">Name A–Z</option>
                    <option value="name-desc">Name Z–A</option>
                    <option value="largest">Largest first</option>
                    <option value="smallest">Smallest first</option>
                  </select>
                </label>
                <div className="viewtoggle" role="group" aria-label="View mode">
                  <button type="button" aria-label="Grid view" aria-pressed={viewMode === "grid"}
                    className={viewMode === "grid" ? "active" : ""}
                    onClick={() => { setViewMode("grid"); localStorage.setItem("fv_view", "grid"); }}>
                    <Icon name="grid" size={17} />
                  </button>
                  <button type="button" aria-label="List view" aria-pressed={viewMode === "list"}
                    className={viewMode === "list" ? "active" : ""}
                    onClick={() => { setViewMode("list"); localStorage.setItem("fv_view", "list"); }}>
                    <Icon name="list" size={17} />
                  </button>
                </div>
              </div>
              {(query || category) && (
                <p id="matchCount" className="muted">
                  {sorted.length} of {files.length} file{files.length === 1 ? "" : "s"} match
                  {query ? ` “${search.trim()}”` : ""}
                  {query && category ? " in " : ""}
                  {category ? `category “${category}”` : ""}
                </p>
              )}
              <p id="usageLine" className="muted">
                {usage && (
                  `Storage: ${usage.file_count} file${usage.file_count === 1 ? "" : "s"} · ${fmtSize(usage.total_bytes)}`
                  + (usage.total_versions > usage.file_count
                    ? ` · ${usage.total_versions} versions using ${fmtSize(usage.total_version_bytes)} in total`
                    : "")
                )}
              </p>
              {sorted.length > 0 && (
                <label className="checkline selectallrow">
                  <input
                    id="selectAll" type="checkbox" className="rowcheck"
                    checked={sorted.every((f) => selected.includes(f.file_id))}
                    onChange={() => toggleSelectAll(sorted)}
                  />
                  Select all {sorted.length} shown
                  {selected.length > 0 && (
                    <span className="pill">{selected.length} selected</span>
                  )}
                </label>
              )}
              {listError && <p id="listError" className="error" role="alert">{listError}</p>}
              {loading && <p className="muted">Loading your files…</p>}
              <ul id="fileList" className={"filelist " + viewMode}>
                {sorted.map((f) => (
                  <FileItem
                    key={f.file_id} f={f} view={viewMode}
                    selectable
                    checked={selected.includes(f.file_id)}
                    onToggleSelect={toggleSelect}
                    onOpen={(file) => setDetailId(file.file_id)}
                  />
                ))}
              </ul>
              {!loading && !files.length && (
                <div className="empty">
                  <Icon name="files" size={28} />
                  <p><strong>No files yet.</strong></p>
                  <p className="muted">Upload your first one — any type, up to 1 GB.</p>
                  <button type="button" onClick={() => go("upload")}>Upload</button>
                </div>
              )}
              {files.length > 0 && !sorted.length && (
                <div className="empty">
                  <Icon name="search" size={28} />
                  <p>
                    No files match{query ? ` “${search.trim()}”` : ""}
                    {category ? ` in category “${category}”` : ""} — try a different word.
                  </p>
                  <button type="button" className="ghost"
                    onClick={() => { setSearch(""); setCategory(""); }}>
                    Clear search &amp; filter
                  </button>
                </div>
              )}
            </div>
          )}

          {panel === "shared" && (
            <div id="panel-shared" className="panel">
              <p className="num">Shared</p>
              <h2>Share links.</h2>
              <p className="muted lede">
                Every password-protected link you have created. Receivers
                need no account — just the link and its password. Revoke
                any link to cut access instantly. Create new links from a
                file&rsquo;s Share tab.
              </p>
              {shares === null && <p className="muted">Loading share links…</p>}
              {shares && shares.length === 0 && (
                <div className="empty">
                  <Icon name="share" size={28} />
                  <p><strong>No share links yet.</strong></p>
                  <p className="muted">Open any file and use its Share tab.</p>
                  <button type="button" onClick={() => go("all")}>Browse files</button>
                </div>
              )}
              <ul className="filelist list">
                {(shares || []).map((s) => (
                  <li key={s.token} className="filecard listrow">
                    <span className="filetext">
                      <span className="name">{s.filename || s.file_id}</span>
                      <span className="meta">
                        {s.is_active ? "Active" : "Revoked"} · {s.download_count} download
                        {s.download_count === 1 ? "" : "s"}
                        {s.created_at ? " · created " + fmtDate(s.created_at) : ""}
                        {s.expires_at ? " · expires " + fmtDate(s.expires_at) : ""}
                      </span>
                    </span>
                    {s.is_active && (
                      <>
                        <button type="button" className="ghost small"
                          onClick={async () => {
                            try {
                              await navigator.clipboard.writeText(
                                window.location.origin + s.url);
                              notify("Link copied");
                            } catch { notify("Copy failed.", "error"); }
                          }}>
                          Copy link
                        </button>
                        <button type="button" className="danger small"
                          onClick={() => revokeShare(s)}>Revoke</button>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {panel === "activity" && (
            <div id="panel-activity" className="panel">
              <p className="num">Activity</p>
              <h2>Audit log.</h2>
              <p className="muted lede">
                Every upload, download, share, edit and delete on your
                account — recorded server-side, newest first.
              </p>
              <button id="exportAuditCsvBtn" type="button"
                className="ghost small" onClick={exportAuditCsv}>
                Export activity (.csv)
              </button>
              <label className="searchwrap">
                <Icon name="search" size={17} />
                <input type="search" placeholder="Filter activity, e.g. share"
                  aria-label="Filter activity"
                  value={auditQuery}
                  onChange={(e) => setAuditQuery(e.target.value)} />
              </label>
              {audit === null && <p className="muted">Loading activity…</p>}
              {audit && auditShown.length === 0 && (
                <p className="muted">No activity matches.</p>)}
              <ul id="auditList" className="auditlist">
                {auditShown.map((r, i) => (
                  <li key={i}>
                    <span className="auditaction">{r.action}</span>
                    <span className="auditdetail">{r.detail || ""}</span>
                    <span className="audittime">
                      {String(r.timestamp || "").slice(0, 19).replace("T", " ")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {panel === "settings" && (
            <SettingsPanel
              username={username}
              appearance={appearance}
              applyAppearance={applyAppearance}
              avatarUrl={avatarUrl}
              onAvatarChanged={loadAvatar}
              notify={notify}
              confirmAction={confirmAction}
              promptAction={promptAction}
              onClose={() => go("home")}
            />
          )}

          {panel === "about" && (
            <div id="panel-about" className="panel">
              <p className="num">About</p>
              <h2>Everything in your vault.</h2>
              <p className="muted lede">
                FileVault v5.0.3 — a secure file vault. Every file is
                encrypted with AES-256-GCM before it is stored, and only
                someone with the file password can open it again.
              </p>
              <div className="featuregrid">
                {FEATURES.map(([icon, title, body]) => (
                  <article key={title} className="featurecard">
                    <span className="featureicon"><Icon name={icon} size={20} /></span>
                    <h3>{title}</h3>
                    <p className="muted">{body}</p>
                  </article>
                ))}
              </div>
              <section className="homesection">
                <h3>How your files stay safe</h3>
                <ol className="steps">
                  <li><strong>Encrypt in your browser</strong> (default) — WebCrypto seals the file before upload.</li>
                  <li><strong>Stored as ciphertext</strong> — AES-256-GCM blobs, PBKDF2 keys, random salt per file.</li>
                  <li><strong>Opened only with the file password</strong> — tampering makes decryption fail.</li>
                  <li><strong>Deleted securely</strong> — blobs are overwritten before removal.</li>
                </ol>
                <p className="muted">
                  Honest limit: if you forget a file password, nobody can
                  recover that file — that is the point of the design.
                </p>
              </section>
            </div>
          )}
        </div>
      </div>

      <nav className="bottomnav" aria-label="Main">
        {NAV.filter(([id]) => id !== "about").map(([id, label, icon]) => (
          <button key={id} type="button"
            className={"bottomitem" + (panel === id ? " active" : "")}
            aria-current={panel === id ? "page" : undefined}
            onClick={() => go(id)}>
            <Icon name={icon} size={21} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      {selected.length > 0 && panel === "all" && (
        <div className="selectionbar" role="toolbar" aria-label="Bulk actions">
          <strong>{selected.length} selected</strong>
          <button id="pinSelectedBtn" type="button" className="ghost small"
            onClick={() => pinSelected(true)}>
            <Icon name="pin" size={15} /> Pin selected
          </button>
          <button id="unpinSelectedBtn" type="button" className="ghost small"
            onClick={() => pinSelected(false)}>
            Unpin selected
          </button>
          <button id="setCategorySelectedBtn" type="button" className="ghost small"
            onClick={setCategorySelected}>
            <Icon name="tag" size={15} /> Set category
          </button>
          <button id="setLabelSelectedBtn" type="button" className="ghost small"
            onClick={setLabelSelected}>
            <Icon name="tag" size={15} /> Set label
          </button>
          <button id="duplicateSelectedBtn" type="button" className="ghost small"
            onClick={duplicateSelected}>
            <Icon name="copy" size={15} /> Make copies
          </button>
          <button id="downloadSelectedBtn" type="button" className="small"
            onClick={downloadSelected}>
            <Icon name="download" size={15} /> Download selected (.zip)
          </button>
          <button id="deleteSelectedBtn" type="button" className="danger small"
            onClick={deleteSelected}>
            <Icon name="trash" size={15} /> Delete selected
          </button>
          <button type="button" className="ghost small" onClick={() => setSelected([])}>
            Clear selection
          </button>
        </div>
      )}

      {detailFile && (
        <FileDetail
          f={detailFile}
          onClose={() => setDetailId(null)}
          onChanged={refreshList}
          notify={notify}
          confirmAction={confirmAction}
          promptAction={promptAction}
        />
      )}
      <Toasts toasts={toasts} dismiss={dismissToast} />
      <AppDialog dialog={dialog} close={closeDialog} />
    </section>
  );
}
