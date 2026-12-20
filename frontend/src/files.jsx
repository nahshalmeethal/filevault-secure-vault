/* VAULT React app v4.11.0 — file list item + multi-file upload.
   One file row: name, meta, Download (asks the file password
   inline), Versions (inline list, download or restore any
   version), Share (inline form, password link), Edit details
   (v4.3.0: change label/category/notes after upload;
   v4.7.0: rename the file too), Delete.
   v4.2.0:
   a row can also carry a selection checkbox (All files bulk
   delete) via the selectable / checked / onToggleSelect props.
   Upload: pick many files or drop many at once, one "Upload all"
   sends them in a single request to /api/files/upload-many, each
   file reports done/failed on its own. */
import React, { useRef, useState } from "react";
import { api, authedFetch } from "./api";
import { decryptInBrowser, encryptInBrowser } from "./crypto";
import { formatBytes } from "./util";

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

export function FileItem({ f, onChanged, selectable, checked, onToggleSelect }) {
  const [open, setOpen] = useState(null); // 'download' | 'versions' | 'share' | 'edit'
  const [dlPassword, setDlPassword] = useState("");
  const [dlError, setDlError] = useState("");
  const [versions, setVersions] = useState(null);
  const [verError, setVerError] = useState("");
  const [shareFilePassword, setShareFilePassword] = useState("");
  const [sharePassword, setSharePassword] = useState("");
  const [shareLink, setShareLink] = useState("");
  const [shareError, setShareError] = useState("");
  // v4.3.0 — edit label/category/notes after upload.
  const [editFilename, setEditFilename] = useState("");
  const [editLabel, setEditLabel] = useState("");
  const [editCategory, setEditCategory] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [editError, setEditError] = useState("");

  async function loadVersions() {
    setVerError("");
    try {
      const list = await api(`/api/files/${f.file_id}/versions`);
      setVersions(list);
    } catch (e) {
      setVerError(e.message);
    }
  }

  function toggle(panel) {
    const next = open === panel ? null : panel;
    setOpen(next);
    if (next === "versions") loadVersions();
    if (next !== "share") { setShareLink(""); setShareError(""); }
    if (next !== "download") setDlError("");
    if (next === "edit") {
      // Prefill with the current details when the panel opens.
      setEditFilename(f.filename || "");
      setEditLabel(f.label || "");
      setEditCategory(f.category || "");
      setEditNotes(f.notes || "");
      setEditError("");
    }
  }

  async function doSaveDetails() {
    setEditError("");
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
      setOpen(null);
      onChanged();
    } catch (e) {
      setEditError(e.message);
    }
  }

  async function doDownload(version) {
    setDlError("");
    try {
      await downloadBlob(f, version, dlPassword);
      setOpen(null);
      setDlPassword("");
    } catch (e) {
      setDlError(e.message);
    }
  }

  async function doRestore(version) {
    try {
      await api(`/api/files/${f.file_id}/versions/${version}/restore`,
                { method: "POST" });
      onChanged();
      loadVersions();
    } catch (e) {
      setVerError(e.message);
    }
  }

  /* v4.5.0 — make a copy: the server copies the encrypted
     blobs, so the copy opens with the same file password. */
  async function doDuplicate() {
    setVerError("");
    try {
      await api(`/api/files/${f.file_id}/duplicate`, { method: "POST" });
      onChanged();
    } catch (e) {
      setVerError(e.message);
    }
  }

  /* v4.8.0 — pin/unpin: pinned files stay at the top of
     All files whatever sort is chosen. */
  async function doPin() {
    setVerError("");
    try {
      await api(`/api/files/${f.file_id}/pin`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pinned: !f.pinned }),
      });
      onChanged();
    } catch (e) {
      setVerError(e.message);
    }
  }

  async function doDelete() {
    if (!window.confirm("Securely delete " + f.filename + " (all versions)?")) return;
    try {
      await api("/api/files/" + f.file_id, { method: "DELETE" });
      onChanged();
    } catch (e) {
      setVerError(e.message);
    }
  }

  async function doShare() {
    setShareError("");
    setShareLink("");
    try {
      const out = await api(`/api/files/${f.file_id}/share`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: sharePassword,
          file_password: shareFilePassword,
          expires_in_hours: 72,
        }),
      });
      setShareLink(window.location.origin + out.url);
    } catch (e) {
      setShareError(e.message);
    }
  }

  const meta = `${formatBytes(f.size)} · ${f.category || "—"} · ${f.label || ""} · v${f.current_version} · ${String(f.created_at || "").slice(0, 10)}${f.client_encrypted ? " · browser-encrypted" : ""}`;

  return (
    <li>
      {selectable && (
        <input
          type="checkbox"
          className="rowcheck"
          aria-label={"Select " + f.filename}
          checked={!!checked}
          onChange={() => onToggleSelect && onToggleSelect(f.file_id)}
        />
      )}
      <span className="filethumb" aria-hidden="true">
        {String(f.filename || "?").charAt(0).toUpperCase()}
      </span>
      <span className="name">{f.pinned ? "📌 " : ""}{f.filename}</span>
      <span className="meta">{meta}</span>
      <button type="button" onClick={() => toggle("download")}>Download</button>
      <button type="button" className="ghost" onClick={() => toggle("versions")}>Versions</button>
      <button type="button" className="ghost" onClick={() => toggle("share")}>Share</button>
      <button type="button" className="ghost" onClick={() => toggle("edit")}>Edit details</button>
      <button type="button" className="ghost" onClick={doDuplicate}>Make a copy</button>
      <button type="button" className="ghost" onClick={doPin}>{f.pinned ? "Unpin" : "Pin"}</button>
      <button type="button" className="danger" onClick={doDelete}>Delete</button>

      {open === "download" && (
        <div className="inlinebox">
          <label>
            File password
            <input
              type="password"
              placeholder="File password"
              value={dlPassword}
              onChange={(e) => setDlPassword(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") doDownload(); }}
            />
          </label>
          {dlError && <p className="error">{dlError}</p>}
          <button type="button" onClick={() => doDownload()}>Download now</button>
        </div>
      )}

      {open === "versions" && (
        <div className="inlinebox">
          {verError && <p className="error">{verError}</p>}
          {versions === null && <p className="muted">Loading versions…</p>}
          {versions && versions.length === 0 && <p className="muted">No versions.</p>}
          {versions && versions.map((v) => (
            <div key={v.version} className="versionrow">
              <span>v{v.version} — {formatBytes(v.size)} — {String(v.created_at || "").slice(0, 10)}</span>
              <button type="button" className="ghost" onClick={() => {
                const pw = dlPassword || window.prompt("File password for " + f.filename + ":");
                if (pw !== null) downloadBlob(f, v.version, pw).catch((e) => setVerError(e.message));
              }}>Download</button>
              {v.version !== f.current_version && (
                <button type="button" className="ghost" onClick={() => doRestore(v.version)}>Restore</button>
              )}
              {v.version === f.current_version && <span className="muted">current</span>}
            </div>
          ))}
        </div>
      )}

      {open === "edit" && (
        <div className="inlinebox">
          <label>
            Filename
            <input
              type="text"
              placeholder="e.g. passport.pdf"
              value={editFilename}
              onChange={(e) => setEditFilename(e.target.value)}
            />
          </label>
          <label>
            Label
            <input
              type="text"
              placeholder="e.g. Passport scan"
              value={editLabel}
              onChange={(e) => setEditLabel(e.target.value)}
            />
          </label>
          <label>
            Category
            <input
              type="text"
              placeholder="e.g. Personal"
              value={editCategory}
              onChange={(e) => setEditCategory(e.target.value)}
            />
          </label>
          <label>
            Notes
            <input
              type="text"
              placeholder="Optional"
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
            />
          </label>
          {editError && <p className="error">{editError}</p>}
          <button type="button" onClick={doSaveDetails}>Save details</button>
        </div>
      )}

      {open === "share" && (
        <div className="inlinebox">
          <label>
            File password (to create the share)
            <input
              type="password"
              placeholder="File password"
              value={shareFilePassword}
              onChange={(e) => setShareFilePassword(e.target.value)}
            />
          </label>
          <label>
            Share password (at least 8 characters)
            <input
              type="password"
              placeholder="Share password"
              value={sharePassword}
              onChange={(e) => setSharePassword(e.target.value)}
            />
          </label>
          {shareError && <p className="error">{shareError}</p>}
          {shareLink && (
            <p className="muted">Share link (expires in 72 hours):<br />
              <code>{shareLink}</code>
            </p>
          )}
          <button type="button" onClick={doShare}>Create share link</button>
        </div>
      )}
    </li>
  );
}

/* --- Multi-file upload queue --- */
export function UploadPanel({ appearance, onUploaded }) {
  const [queue, setQueue] = useState([]);
  const [filePassword, setFilePassword] = useState("");
  const [clientEncrypt, setClientEncrypt] = useState(true);
  const [label, setLabel] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileInput = useRef(null);

  function addToQueue(files) {
    const items = Array.from(files).map((file) => ({ file, status: "queued" }));
    setQueue((q) => [...q, ...items]);
  }

  async function uploadAll() {
    setError("");
    if (!queue.length) { setError("Choose files first."); return; }
    if (filePassword.length < 8) {
      setError("File password must be at least 8 characters.");
      return;
    }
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
      }
      onUploaded();
    } catch (e) {
      setQueue((q) => q.map((item) => ({ ...item, status: "failed: " + e.message })));
      setError(e.message);
    }
  }

  return (
    <div id="panel-upload" className="panel">
      <p className="num">01 / Upload</p>
      <h2>Your files, armored.</h2>
      <p id="welcomeMsg" className="muted">{appearance.welcome_message}</p>
      <div
        id="dropzone"
        className={dragOver ? "dropzone over" : "dropzone"}
        onClick={() => fileInput.current && fileInput.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (e.dataTransfer.files.length) addToQueue(e.dataTransfer.files);
        }}
      >
        Drag files here, or click to add
        <input
          id="fileInput"
          ref={fileInput}
          type="file"
          multiple
          onChange={(e) => { addToQueue(e.target.files); e.target.value = ""; }}
        />
      </div>
      <ul id="queueList" className="filelist">
        {queue.map((item, i) => (
          <li key={item.file.name + i}>
            <span className="filethumb" aria-hidden="true">
              {String(item.file.name || "?").charAt(0).toUpperCase()}
            </span>
            <span className="name">{item.file.name}</span>
            <span className="meta">
              {fmtSize(item.file.size)} · {item.file.type || "unknown type"} · {item.status}
            </span>
            <button
              type="button"
              className="ghost"
              onClick={() => setQueue((q) => q.filter((_, j) => j !== i))}
            >
              Remove
            </button>
          </li>
        ))}
        {!queue.length && (
          <li className="muted">No files queued — pick or drop some above.</li>
        )}
      </ul>
      <label>
        File password
        <input
          id="filePassword"
          type="password"
          placeholder="At least 8 characters"
          value={filePassword}
          onChange={(e) => setFilePassword(e.target.value)}
        />
      </label>
      <label className="checkline">
        <input
          id="clientEncrypt"
          type="checkbox"
          className="check"
          checked={clientEncrypt}
          onChange={(e) => setClientEncrypt(e.target.checked)}
        />
        Encrypt in my browser first
      </label>
      <label>
        Label
        <input
          id="label"
          placeholder="e.g. Passport scan"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
        />
      </label>
      <label>
        Category
        <input
          id="category"
          placeholder="e.g. Personal"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
      </label>
      <label>
        Notes
        <input
          id="notes"
          placeholder="Optional"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </label>
      <p id="uploadError" className="error">{error}</p>
      <button id="uploadBtn" type="button" onClick={uploadAll}>Upload all</button>
    </div>
  );
}
