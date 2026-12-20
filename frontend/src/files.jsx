/* VAULT React app v5.0.0 — file card, unified file detail
   drawer, multi-file upload.
   v5 combines what used to be seven row buttons + four inline
   boxes into one card (tap to open) and one detail drawer with
   Download / Edit details / Versions / Share in one place.
   Every v4 action is preserved: download (file password),
   rename + label/category/notes, versions download/restore,
   share-link create/list/revoke, make a copy, pin/unpin,
   secure delete, selection checkbox for bulk actions. */
import React, { useEffect, useRef, useState } from "react";
import { api, authedFetch } from "./api";
import { decryptInBrowser, encryptInBrowser } from "./crypto";
import { Icon, fileKind, fmtDate, formatBytes } from "./util";

export function fmtSize(n) {
  return formatBytes(n);
}

function triggerBrowserDownload(blob, filename) {
  const a = document.createElement("a");
  const url = URL.createObjectURL(blob);
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

async function downloadBlob(f, version, password) {
  const path = version
    ? `/api/files/${f.file_id}/versions/${version}/download`
    : `/api/files/${f.file_id}/download`;
  const res = await authedFetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.detail || ("Download failed: " + res.status));
  }
  let blob = await res.blob();
  if (res.headers.get("X-Client-Encrypted") === "true") {
    try {
      const plain = await decryptInBrowser(
        new Uint8Array(await blob.arrayBuffer()), password);
      blob = new Blob([plain]);
    } catch {
      throw new Error("Wrong file password — browser decryption failed.");
    }
  }
  triggerBrowserDownload(blob, f.filename);
}

/* --- One file card (grid + list share this) --- */
export function FileItem({ f, selectable, checked, onToggleSelect, onOpen, view }) {
  return (
    <li className={"filecard" + (checked ? " selected" : "") + (view === "list" ? " listrow" : "")}>
      {selectable && (
        <input
          type="checkbox"
          className="rowcheck"
          aria-label={"Select " + f.filename}
          checked={!!checked}
          onChange={() => onToggleSelect && onToggleSelect(f.file_id)}
          onClick={(e) => e.stopPropagation()}
        />
      )}
      <button type="button" className="filemain" onClick={() => onOpen && onOpen(f)}
        aria-label={"Open " + f.filename}>
        <span className="filethumb" aria-hidden="true">{fileKind(f.filename)}</span>
        <span className="filetext">
          <span className="name">
            {f.pinned && <span className="pinmark" title="Pinned"><Icon name="pin" size={13} /></span>}
            {f.filename}
          </span>
          <span className="meta">
            {formatBytes(f.size)}
            {f.category ? " · " + f.category : ""}
            {f.label ? " · " + f.label : ""}
            {" · v" + f.current_version + " · " + fmtDate(f.created_at)}
            {f.client_encrypted ? " · browser-encrypted" : ""}
          </span>
        </span>
        <span className="filechev" aria-hidden="true">›</span>
      </button>
    </li>
  );
}

/* --- Unified file detail drawer --- */
export function FileDetail({ f, onClose, onChanged, notify, confirmAction, promptAction }) {
  const [tab, setTab] = useState("details");
  const [dlPassword, setDlPassword] = useState("");
  const [busy, setBusy] = useState("");
  const [versions, setVersions] = useState(null);
  const [shares, setShares] = useState(null);
  const [shareFilePassword, setShareFilePassword] = useState("");
  const [sharePassword, setSharePassword] = useState("");
  const [shareHours, setShareHours] = useState("72");
  const [shareLink, setShareLink] = useState("");
  const [editFilename, setEditFilename] = useState(f.filename || "");
  const [editLabel, setEditLabel] = useState(f.label || "");
  const [editCategory, setEditCategory] = useState(f.category || "");
  const [editNotes, setEditNotes] = useState(f.notes || "");

  useEffect(() => {
    setEditFilename(f.filename || "");
    setEditLabel(f.label || "");
    setEditCategory(f.category || "");
    setEditNotes(f.notes || "");
  }, [f.file_id, f.filename, f.label, f.category, f.notes]);

  useEffect(() => {
    function onKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function loadVersions() {
    try { setVersions(await api(`/api/files/${f.file_id}/versions`)); }
    catch (e) { notify(e.message, "error"); }
  }
  async function loadShares() {
    try { setShares(await api(`/api/files/${f.file_id}/shares`)); }
    catch (e) { notify(e.message, "error"); }
  }
  useEffect(() => {
    if (tab === "versions" && versions === null) loadVersions();
    if (tab === "share" && shares === null) loadShares();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab]);

  async function doDownload(version) {
    let pw = dlPassword;
    if (!pw) {
      pw = await promptAction({
        title: "Download " + f.filename,
        body: "Enter the file password to decrypt and download.",
        input: { label: "File password", type: "password" },
        confirmLabel: "Download",
      });
      if (!pw) return;
    }
    setBusy("download");
    try {
      await downloadBlob(f, version, pw);
      notify("Downloading " + f.filename);
    } catch (e) { notify(e.message, "error"); }
    setBusy("");
  }

  async function doSaveDetails() {
    setBusy("save");
    try {
      await api(`/api/files/${f.file_id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          filename: editFilename,
          label: editLabel,
          category: editCategory,
          notes: editNotes,
        }),
      });
      notify("Details saved");
      onChanged();
    } catch (e) { notify(e.message, "error"); }
    setBusy("");
  }

  async function doRestore(version) {
    const ok = await confirmAction({
      title: "Restore version " + version + "?",
      body: "Version " + version + " becomes the current version. Nothing is deleted.",
      confirmLabel: "Restore",
    });
    if (!ok) return;
    try {
      await api(`/api/files/${f.file_id}/versions/${version}/restore`,
                { method: "POST" });
      notify("Restored version " + version);
      setVersions(null);
      onChanged();
    } catch (e) { notify(e.message, "error"); }
  }

  /* Make a copy: the server copies the encrypted blobs, so the
     copy opens with the same file password. */
  async function doDuplicate() {
    setBusy("copy");
    try {
      await api(`/api/files/${f.file_id}/duplicate`, { method: "POST" });
      notify("Copy made");
      onChanged();
    } catch (e) { notify(e.message, "error"); }
    setBusy("");
  }

  /* Pin/unpin: pinned files stay at the top of All files. */
  async function doPin() {
    try {
      await api(`/api/files/${f.file_id}/pin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pinned: !f.pinned }),
      });
      notify(f.pinned ? "Unpinned" : "Pinned to top");
      onChanged();
    } catch (e) { notify(e.message, "error"); }
  }

  async function doDelete() {
    const ok = await confirmAction({
      title: "Delete " + f.filename + "?",
      body: "All versions and share links are securely deleted. This cannot be undone.",
      confirmLabel: "Delete",
      danger: true,
    });
    if (!ok) return;
    try {
      await api("/api/files/" + f.file_id, { method: "DELETE" });
      notify("Deleted " + f.filename);
      onClose();
      onChanged();
    } catch (e) { notify(e.message, "error"); }
  }

  async function doShare() {
    setBusy("share");
    try {
      const out = await api(`/api/files/${f.file_id}/share`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: sharePassword,
          file_password: shareFilePassword,
          expires_in_hours: Number(shareHours) || 72,
        }),
      });
      setShareLink(window.location.origin + out.url);
      setShares(null);
      notify("Share link created");
    } catch (e) { notify(e.message, "error"); }
    setBusy("");
  }

  async function revokeShare(token) {
    const ok = await confirmAction({
      title: "Revoke this share link?",
      body: "Anyone with the link loses access immediately.",
      confirmLabel: "Revoke",
      danger: true,
    });
    if (!ok) return;
    try {
      await api(`/api/files/${f.file_id}/shares/${encodeURIComponent(token)}`,
                { method: "DELETE" });
      notify("Share link revoked");
      setShares(null);
      loadShares();
    } catch (e) { notify(e.message, "error"); }
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      notify("Link copied");
    } catch {
      notify("Copy failed — select the link and copy it manually.", "error");
    }
  }

  return (
    <div className="scrim drawer-scrim" onClick={onClose}>
      <aside className="drawer" role="dialog" aria-modal="true"
        aria-label={f.filename} onClick={(e) => e.stopPropagation()}>
        <div className="drawerhead">
          <span className="filethumb big" aria-hidden="true">{fileKind(f.filename)}</span>
          <div className="drawertitle">
            <h3>{f.filename}</h3>
            <p className="meta">
              {formatBytes(f.size)} · version {f.current_version} · {fmtDate(f.created_at)}
              {f.client_encrypted ? " · browser-encrypted" : " · server-encrypted"}
              {f.pinned ? " · pinned" : ""}
            </p>
          </div>
          <button type="button" className="iconbtn" aria-label="Close"
            onClick={onClose}><Icon name="x" /></button>
        </div>

        <div className="draweractions">
          <button type="button" onClick={() => doDownload()} disabled={busy === "download"}>
            <Icon name="download" size={17} /> Download
          </button>
          <button type="button" className="ghost" onClick={doPin}>
            <Icon name="pin" size={17} /> {f.pinned ? "Unpin" : "Pin"}
          </button>
          <button type="button" className="ghost" onClick={doDuplicate} disabled={busy === "copy"}>
            <Icon name="copy" size={17} /> Make a copy
          </button>
        </div>
        <label className="dlpw">
          File password (for download)
          <input type="password" placeholder="File password" autoComplete="off"
            value={dlPassword} onChange={(e) => setDlPassword(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") doDownload(); }} />
        </label>

        <div className="tabs" role="tablist" aria-label="File sections">
          {[["details", "Edit details"], ["versions", "Versions"], ["share", "Share"]].map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id}
              className={"tab" + (tab === id ? " active" : "")}
              onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>

        {tab === "details" && (
          <div className="tabbody">
            <label>
              Filename
              <input type="text" placeholder="e.g. passport.pdf"
                value={editFilename}
                onChange={(e) => setEditFilename(e.target.value)} />
            </label>
            <label>
              Label
              <input type="text" placeholder="e.g. Passport scan"
                value={editLabel}
                onChange={(e) => setEditLabel(e.target.value)} />
            </label>
            <label>
              Category
              <input type="text" placeholder="e.g. Personal"
                value={editCategory}
                onChange={(e) => setEditCategory(e.target.value)} />
            </label>
            <label>
              Notes
              <input type="text" placeholder="Optional"
                value={editNotes}
                onChange={(e) => setEditNotes(e.target.value)} />
            </label>
            <button type="button" onClick={doSaveDetails} disabled={busy === "save"}>
              Save details
            </button>
            <div className="dangerzone">
              <p className="muted">Securely delete this file and every version.</p>
              <button type="button" className="dangerbtn" onClick={doDelete}>
                <Icon name="trash" size={16} /> Delete file
              </button>
            </div>
          </div>
        )}

        {tab === "versions" && (
          <div className="tabbody">
            {versions === null && <p className="muted">Loading versions…</p>}
            {versions && versions.length === 0 && <p className="muted">No versions.</p>}
            {versions && versions.map((v) => (
              <div key={v.version} className="versionrow">
                <span>
                  <strong>v{v.version}</strong> · {formatBytes(v.size)} · {fmtDate(v.created_at)}
                  {v.version === f.current_version && <span className="pill">current</span>}
                </span>
                <button type="button" className="ghost small"
                  onClick={() => doDownload(v.version)}>Download</button>
                {v.version !== f.current_version && (
                  <button type="button" className="ghost small"
                    onClick={() => doRestore(v.version)}>Restore</button>
                )}
              </div>
            ))}
          </div>
        )}

        {tab === "share" && (
          <div className="tabbody">
            <p className="muted">
              Create a password-protected link. The receiver needs no
              account — just the link and the share password.
            </p>
            <label>
              File password (to create the share)
              <input type="password" placeholder="File password" autoComplete="off"
                value={shareFilePassword}
                onChange={(e) => setShareFilePassword(e.target.value)} />
            </label>
            <label>
              Share password (at least 8 characters)
              <input type="password" placeholder="Share password" autoComplete="off"
                value={sharePassword}
                onChange={(e) => setSharePassword(e.target.value)} />
            </label>
            <label>
              Expires after
              <select value={shareHours} onChange={(e) => setShareHours(e.target.value)}>
                <option value="24">24 hours</option>
                <option value="72">3 days</option>
                <option value="168">7 days</option>
                <option value="720">30 days</option>
              </select>
            </label>
            <button type="button" onClick={doShare} disabled={busy === "share"}>
              Create share link
            </button>
            {shareLink && (
              <div className="sharelinkbox">
                <code>{shareLink}</code>
                <button type="button" className="ghost small"
                  onClick={() => copyText(shareLink)}>Copy link</button>
              </div>
            )}
            <h4>Existing links for this file</h4>
            {shares === null && <p className="muted">Loading…</p>}
            {shares && shares.length === 0 && (
              <p className="muted">No share links yet.</p>)}
            {shares && shares.map((s) => (
              <div key={s.token} className="versionrow">
                <span>
                  {s.is_active ? "Active" : "Revoked"} · {s.download_count} download
                  {s.download_count === 1 ? "" : "s"}
                  {s.expires_at ? " · expires " + fmtDate(s.expires_at) : ""}
                </span>
                {s.is_active && (
                  <>
                    <button type="button" className="ghost small"
                      onClick={() => copyText(window.location.origin + s.url)}>
                      Copy
                    </button>
                    <button type="button" className="danger small"
                      onClick={() => revokeShare(s.token)}>Revoke</button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}

/* --- Multi-file upload queue --- */
export function UploadPanel({ appearance, onUploaded, notify, goFiles }) {
  const [queue, setQueue] = useState([]);
  const [filePassword, setFilePassword] = useState("");
  const [clientEncrypt, setClientEncrypt] = useState(true);
  const [label, setLabel] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const fileInput = useRef(null);

  function addToQueue(files) {
    const items = Array.from(files).map((file) => ({ file, status: "queued" }));
    if (items.length) setQueue((q) => [...q, ...items]);
  }

  async function uploadAll() {
    setError("");
    if (!queue.length) { setError("Choose files first."); return; }
    if (filePassword.length < 8) {
      setError("File password must be at least 8 characters.");
      return;
    }
    setBusy(true);
    setQueue((q) => q.map((item) => ({ ...item, status: "uploading…" })));
    try {
      const fd = new FormData();
      for (const item of queue) {
        let payload = item.file;
        if (clientEncrypt) {
          const plain = new Uint8Array(await item.file.arrayBuffer());
          payload = new Blob(
            [await encryptInBrowser(plain, filePassword)],
            { type: item.file.type });
        }
        fd.append("files", payload, item.file.name);
      }
      fd.append("password", filePassword);
      fd.append("label", label);
      fd.append("category", category);
      fd.append("notes", notes);
      fd.append("client_encrypted", clientEncrypt ? "true" : "false");
      const out = await api("/api/files/upload-many", {
        method: "POST", body: fd,
      });
      const byName = new Map(out.results.map((r) => [r.filename, r]));
      const next = queue.map((item) => {
        const r = byName.get(item.file.name);
        return {
          ...item,
          status: r && r.status === "ok"
            ? "done" : "failed: " + (r ? r.detail : "unknown"),
        };
      });
      const failed = next.filter((item) => item.status.startsWith("failed"));
      setQueue(failed);
      setFilePassword("");
      if (fileInput.current) fileInput.current.value = "";
      if (out.failed) {
        setError(out.failed + " file(s) failed — they are still queued, fix and retry.");
        notify(out.failed + " upload(s) failed", "error");
      } else {
        notify(out.uploaded + " file" + (out.uploaded === 1 ? "" : "s")
          + " encrypted and stored");
      }
      onUploaded();
    } catch (e) {
      setQueue((q) => q.map((item) => ({ ...item, status: "failed: " + e.message })));
      setError(e.message);
    }
    setBusy(false);
  }

  const totalBytes = queue.reduce((sum, i) => sum + i.file.size, 0);

  return (
    <div id="panel-upload" className="panel">
      <div className="panelhead">
        <div>
          <p className="num">Upload</p>
          <h2>Your files, armored.</h2>
          <p id="welcomeMsg" className="muted">{appearance.welcome_message}</p>
        </div>
      </div>
      <div
        id="dropzone"
        className={dragOver ? "dropzone over" : "dropzone"}
        role="button" tabIndex={0}
        aria-label="Add files to upload"
        onClick={() => fileInput.current && fileInput.current.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            if (fileInput.current) fileInput.current.click();
          }
        }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files.length) addToQueue(e.dataTransfer.files);
        }}
      >
        <strong>Drag files here, or tap to add</strong>
        <span>Any type · up to 1 GB each · unlimited count</span>
        <input
          id="fileInput"
          ref={fileInput}
          type="file"
          multiple
          onChange={(e) => { addToQueue(e.target.files); e.target.value = ""; }}
        />
      </div>
      {queue.length > 0 && (
        <>
          <p className="muted">
            {queue.length} file{queue.length === 1 ? "" : "s"} queued · {fmtSize(totalBytes)}
          </p>
          <ul id="queueList" className="filelist grid">
            {queue.map((item, i) => (
              <li key={item.file.name + i} className="filecard listrow">
                <span className="filethumb" aria-hidden="true">{fileKind(item.file.name)}</span>
                <span className="filetext">
                  <span className="name">{item.file.name}</span>
                  <span className="meta">
                    {fmtSize(item.file.size)} · {item.file.type || "unknown type"} · {item.status}
                  </span>
                </span>
                <button
                  type="button" className="ghost small"
                  onClick={() => setQueue((q) => q.filter((_, j) => j !== i))}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="formgrid">
        <label>
          File password
          <input
            id="filePassword"
            type="password"
            placeholder="At least 8 characters"
            autoComplete="off"
            value={filePassword}
            onChange={(e) => setFilePassword(e.target.value)}
          />
          <span className="hint">One password for this batch. You need it to download — it is never stored.</span>
        </label>
        <label>
          Label
          <input id="label" placeholder="e.g. Passport scan"
            value={label} onChange={(e) => setLabel(e.target.value)} />
        </label>
        <label>
          Category
          <input id="category" placeholder="e.g. Personal"
            value={category} onChange={(e) => setCategory(e.target.value)} />
        </label>
        <label>
          Notes
          <input id="notes" placeholder="Optional"
            value={notes} onChange={(e) => setNotes(e.target.value)} />
        </label>
      </div>
      <label className="checkline">
        <input
          id="clientEncrypt"
          type="checkbox"
          className="check"
          checked={clientEncrypt}
          onChange={(e) => setClientEncrypt(e.target.checked)}
        />
        <span>
          Encrypt in my browser first
          <span className="hint">Recommended — the server only ever stores ciphertext.</span>
        </span>
      </label>
      {error && <p id="uploadError" className="error" role="alert">{error}</p>}
      <div className="actionrow">
        <button id="uploadBtn" type="button" onClick={uploadAll} disabled={busy}>
          {busy ? "Encrypting & uploading…" : "Upload all"}
        </button>
        {goFiles && (
          <button type="button" className="ghost" onClick={goFiles}>
            View my files
          </button>
        )}
      </div>
    </div>
  );
}
