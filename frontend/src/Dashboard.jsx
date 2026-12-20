/* VAULT React app v4.11.0 — dashboard shell: slim top bar with a
   Menu button, one panel at a time (upload / recent / all files /
   settings), live sync over WebSocket. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { api, authedFetch, getToken } from "./api";
import { FileItem, UploadPanel, fmtSize } from "./files";
import { SettingsPanel } from "./settings";
import { Shield } from "./util";

export function Dashboard({ username, appearance, applyAppearance, onLogout }) {
  const [panel, setPanel] = useState("upload");
  const [menuOpen, setMenuOpen] = useState(false);
  const [live, setLive] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [files, setFiles] = useState([]);
  const [usage, setUsage] = useState(null);
  const [listError, setListError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("newest");
  const [category, setCategory] = useState("");
  /* v4.2.0 — bulk delete: file_ids ticked in All files. Kept as
     an array so the count and the delete loop stay simple. */
  const [selected, setSelected] = useState([]);
  const [bulkError, setBulkError] = useState("");
  const ws = useRef(null);
  const avatarUrlRef = useRef("");

  const refreshList = useCallback(async () => {
    setListError("");
    try {
      const list = await api("/api/files");
      setFiles(list);
    } catch (e) {
      setListError(e.message);
    }
    try {
      setUsage(await api("/api/files/usage"));
    } catch { /* usage is a nicety — the list still works without it */ }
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

  /* Live sync (Enhancement 6): the server broadcasts file_changed
     whenever one of this user's files changes. */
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
    return () => {
      socket.close();
      ws.current = null;
    };
  }, [refreshList]);

  useEffect(() => {
    refreshList();
    loadAvatar();
  }, [refreshList, loadAvatar]);

  useEffect(() => {
    if (panel === "all" || panel === "recent") refreshList();
  }, [panel, refreshList]);

  useEffect(() => {
    function onDocClick(e) {
      if (menuOpen && !e.target.closest(".menu")) setMenuOpen(false);
    }
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [menuOpen]);

  function menuGo(next) {
    setMenuOpen(false);
    setPanel(next);
  }

  /* v4.2.0 — bulk delete helpers. Selection only ever holds ids
     from the current All-files view, so a file deleted elsewhere
     cannot linger as a stale tick. */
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
  /* v4.4.0 — download selected as one ZIP: one password is
     applied to every ticked file (upload-many stores a batch
     under one password), files that will not decrypt with it
     are skipped and named by the server, not failed. */
  async function downloadSelected() {
    if (!selected.length) return;
    const password = window.prompt(
      "File password for the selected files (one password is applied to all of them):");
    if (!password) return;
    setBulkError("");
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
      if (skipped) {
        setBulkError("Skipped (wrong password or browser-encrypted): " + skipped);
      }
    } catch (e) {
      setBulkError(e.message);
    }
  }
  /* v4.6.0 — export the file list as CSV: metadata only (no
     contents, no passwords), a safe inventory to keep outside
     the vault. The server escapes formula-like cells. */
  async function exportCsv() {
    setBulkError("");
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
    } catch (e) {
      setBulkError(e.message);
    }
  }
  /* v4.9.0 — pin/unpin selected: one request pins or unpins
     every ticked file, so favourites can be set in bulk. The
     selection is kept, so the action can be undone in place. */
  async function pinSelected(pinned) {
    if (!selected.length) return;
    setBulkError("");
    try {
      await api("/api/files/pin-many", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected, pinned }),
      });
      refreshList();
    } catch (e) {
      setBulkError(e.message);
    }
  }
  /* v4.10.0 — set category for selected: one request puts every
     ticked file in the same category (empty clears it), so a
     batch can be organised in one go. Selection is kept. */
  async function setCategorySelected() {
    if (!selected.length) return;
    const category = window.prompt(
      "Category for the selected files (leave empty to clear):");
    if (category === null) return;
    setBulkError("");
    try {
      await api("/api/files/category-many", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected, category }),
      });
      refreshList();
    } catch (e) {
      setBulkError(e.message);
    }
  }
  /* v4.11.0 — make copies of selected: one request copies
     every ticked file (all versions, same file passwords),
     so a batch can be duplicated in one go. Selection is
     kept; the copies appear in the list. */
  async function duplicateSelected() {
    if (!selected.length) return;
    if (!window.confirm(
      "Make a copy of " + selected.length + " selected file"
      + (selected.length === 1 ? "" : "s") + "?")) return;
    setBulkError("");
    try {
      await api("/api/files/duplicate-many", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ file_ids: selected }),
      });
      refreshList();
    } catch (e) {
      setBulkError(e.message);
    }
  }
  async function deleteSelected() {
    if (!selected.length) return;
    if (!window.confirm(
      "Securely delete " + selected.length + " file"
      + (selected.length === 1 ? "" : "s") + " (all versions)?")) return;
    setBulkError("");
    let failed = 0;
    for (const fileId of selected) {
      try {
        await api("/api/files/" + fileId, { method: "DELETE" });
      } catch {
        failed += 1;
      }
    }
    setSelected([]);
    if (failed) setBulkError(failed + " file(s) could not be deleted — they are still listed.");
    refreshList();
  }

  const recent = [...files]
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")))
    .slice(0, 10);
  /* v3.2.0 — search matches name, label, category and notes, so a
     file can be found by what it is, not just what it is called.
     Search is case-insensitive and matches part of any field. */
  const query = search.trim().toLowerCase();
  const filtered = !query ? files : files.filter((f) =>
    [f.filename, f.label, f.category, f.notes]
      .some((v) => String(v || "").toLowerCase().includes(query)));
  /* v3.3.0 — category filter: the distinct categories on this
     user's files, sorted, so the list can be narrowed to one kind
     of file. Applied after the search filter, before the sort. */
  const categories = [...new Set(files.map((f) =>
    String(f.category || "").trim()).filter(Boolean))].sort();
  const byCategory = !category ? filtered : filtered.filter((f) =>
    String(f.category || "").trim() === category);
  /* v3.1.0 — sort the All files list: newest / oldest / name /
     size, applied after the search filter. */
  /* v4.8.0 — pinned files always stay on top, then the chosen
     sort orders the rest (and the pinned group itself). */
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

  return (
    <section id="view-dashboard" className="view">
      <header className="topbar">
        <span className="brand">
          <Shield small />
          <span id="dashTitle">{appearance.app_name}</span>
        </span>
        <span id="liveDot" className={live ? "livedot" : "livedot off"} title="Live sync">
          {live ? "live" : "offline"}
        </span>
        <div className="topright">
          {avatarUrl && (
            <img id="avatarImg" className="avatar" alt="Profile photo" src={avatarUrl} />
          )}
          <div className="menu">
            <button
              id="menuBtn"
              type="button"
              className="ghost"
              onClick={(e) => { e.stopPropagation(); setMenuOpen((o) => !o); }}
            >
              Menu
            </button>
            {!menuOpen ? null : (
              <div id="menuDrop" className="menudrop">
                <button id="menuCustomize" type="button" onClick={() => menuGo("settings")}>Customize</button>
                <button id="menuRecent" type="button" onClick={() => menuGo("recent")}>Recently added files</button>
                <button id="menuAll" type="button" onClick={() => menuGo("all")}>All files</button>
                <button id="menuUpload" type="button" onClick={() => menuGo("upload")}>Upload</button>
                <button id="menuSettings" type="button" onClick={() => menuGo("settings")}>Settings</button>
                <button id="menuLogout" type="button" onClick={onLogout}>Log out</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="dash">
        {panel === "upload" && (
          <UploadPanel appearance={appearance} onUploaded={refreshList} />
        )}

        {panel === "recent" && (
          <div id="panel-recent" className="panel">
            <div className="panelhead">
              <div>
                <p className="num">02 / Recently added</p>
                <h2>Latest first.</h2>
              </div>
              <button id="closeRecentBtn" type="button" className="ghost" onClick={() => setPanel("upload")}>Close</button>
            </div>
            <p id="recentError" className="error">{listError}</p>
            <ul id="recentList" className="filelist">
              {recent.map((f) => (
                <FileItem key={f.file_id} f={f} onChanged={refreshList} />
              ))}
              {!recent.length && (
                <li className="muted">Nothing uploaded yet.</li>
              )}
            </ul>
          </div>
        )}

        {panel === "all" && (
          <div id="panel-all" className="panel">
            <div className="panelhead">
              <div>
                <p className="num">03 / All files</p>
                <h2>Everything.</h2>
              </div>
              <button id="closeAllBtn" type="button" className="ghost" onClick={() => setPanel("upload")}>Close</button>
            </div>
            <input
              id="search"
              type="search"
              placeholder="Search by name, label, category or notes"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {(query || category) && (
              <p id="matchCount" className="muted">
                {sorted.length} of {files.length} file{files.length === 1 ? "" : "s"} match
                {query ? ` “${search.trim()}”` : ""}
                {query && category ? " in " : ""}
                {category ? `category “${category}”` : ""}
              </p>
            )}
            <label className="sortrow" htmlFor="sortSelect">
              Sort
              <select
                id="sortSelect"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="name">Name A–Z</option>
                <option value="name-desc">Name Z–A</option>
                <option value="largest">Largest first</option>
                <option value="smallest">Smallest first</option>
              </select>
            </label>
            <label className="sortrow" htmlFor="categorySelect">
              Category
              <select
                id="categorySelect"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
            {sorted.length > 0 && (
              <div className="bulkrow">
                <label className="checkline">
                  <input
                    id="selectAll"
                    type="checkbox"
                    className="check"
                    checked={sorted.length > 0 && sorted.every((f) => selected.includes(f.file_id))}
                    onChange={() => toggleSelectAll(sorted)}
                  />
                  Select all {sorted.length} shown
                </label>
                <button id="exportCsvBtn" type="button" className="ghost" onClick={exportCsv}>
                  Export list (.csv)
                </button>
                {selected.length > 0 && (
                  <>
                    <button id="pinSelectedBtn" type="button" className="ghost" onClick={() => pinSelected(true)}>
                      Pin selected ({selected.length})
                    </button>
                    <button id="unpinSelectedBtn" type="button" className="ghost" onClick={() => pinSelected(false)}>
                      Unpin selected ({selected.length})
                    </button>
                    <button id="setCategorySelectedBtn" type="button" className="ghost" onClick={setCategorySelected}>
                      Set category ({selected.length})
                    </button>
                    <button id="duplicateSelectedBtn" type="button" className="ghost" onClick={duplicateSelected}>
                      Make copies ({selected.length})
                    </button>
                    <button id="downloadSelectedBtn" type="button" onClick={downloadSelected}>
                      Download selected (.zip) ({selected.length})
                    </button>
                    <button id="deleteSelectedBtn" type="button" className="danger" onClick={deleteSelected}>
                      Delete selected ({selected.length})
                    </button>
                    <button type="button" className="ghost" onClick={() => setSelected([])}>Clear selection</button>
                  </>
                )}
              </div>
            )}
            {bulkError && <p id="bulkError" className="error">{bulkError}</p>}
            <p id="usageLine" className="muted">
              {usage && (
                `Storage: ${usage.file_count} file${usage.file_count === 1 ? "" : "s"} · ${fmtSize(usage.total_bytes)}`
                + (usage.total_versions > usage.file_count
                  ? ` · ${usage.total_versions} versions using ${fmtSize(usage.total_version_bytes)} in total`
                  : "")
              )}
            </p>
            <p id="listError" className="error">{listError}</p>
            <ul id="fileList" className="filelist">
              {sorted.map((f) => (
                <FileItem
                  key={f.file_id}
                  f={f}
                  onChanged={refreshList}
                  selectable
                  checked={selected.includes(f.file_id)}
                  onToggleSelect={toggleSelect}
                />
              ))}
              {!files.length && (
                <li className="muted">No files yet — upload your first one.</li>
              )}
              {files.length > 0 && !sorted.length && (
                <li className="muted">
                  No files match{query ? ` “${search.trim()}”` : ""}
                  {category ? ` in category “${category}”` : ""} — try a different word.
                </li>
              )}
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
            onClose={() => setPanel("upload")}
          />
        )}
      </div>
    </section>
  );
}
