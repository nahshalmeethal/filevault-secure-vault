/* VAULT React app v3.0.0 — dashboard shell: slim top bar with a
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

  const recent = [...files]
    .sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")))
    .slice(0, 10);
  const filtered = files.filter((f) =>
    f.filename.toLowerCase().includes(search.toLowerCase()));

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
              placeholder="Search by name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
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
              {filtered.map((f) => (
                <FileItem key={f.file_id} f={f} onChanged={refreshList} />
              ))}
              {!files.length && (
                <li className="muted">No files yet — upload your first one.</li>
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
