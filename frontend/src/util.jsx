/* VAULT React app v5.0.0 — shared helpers: appearance defaults,
   password rules, byte formatting, the gold shield mark, the
   v5 icon set, toasts and in-app dialogs (replacing browser
   prompt/confirm/alert everywhere). */
import React, { useEffect, useRef, useState } from "react";

export const DEFAULT_APPEARANCE = {
  theme: "dark",
  accent: "#c9a227",
  app_name: "VAULT",
  welcome_message: "Armored vault — your files, locked down.",
  density: "comfortable",
};

export const ACCENTS = [
  "#c9a227", "#5b8cff", "#22c55e", "#f59e0b", "#ef4444", "#a855f7",
];

export function passwordRules(pw) {
  return {
    length: pw.length >= 8,
    letter: /[A-Za-z]/.test(pw),
    number: /[0-9]/.test(pw),
    special: /[!@#$%^&*_\-+=]/.test(pw),
  };
}

export function formatBytes(n) {
  if (!n) return "0 B";
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
  if (n < 1024 * 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + " MB";
  return (n / 1024 / 1024 / 1024).toFixed(2) + " GB";
}

export function fmtDate(s) {
  if (!s) return "";
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return String(s).slice(0, 10);
  return d.toLocaleDateString(undefined, {
    day: "numeric", month: "short", year: "numeric",
  });
}

export function Shield({ small }) {
  return (
    <svg
      className={small ? "shield-mark small" : "shield-mark"}
      viewBox="0 0 24 26"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1 L22 5 V13 C22 19 17 23.5 12 25 C7 23.5 2 19 2 13 V5 Z"
        stroke="#c9a227"
        strokeWidth="1.6"
        fill="rgba(201,162,39,.12)"
      />
      <path
        d="M8 12.5 L11 15.5 L16.5 9.5"
        stroke="#c9a227"
        strokeWidth="1.8"
        fill="none"
      />
    </svg>
  );
}

export function PasswordChecklist({ password, id }) {
  const rules = passwordRules(password);
  const items = [
    ["length", "At least 8 characters"],
    ["letter", "At least one letter"],
    ["number", "At least one number"],
    ["special", "At least one special character (! @ # $ % ^ & * _ - + =)"],
  ];
  return (
    <ul id={id} className="checklist">
      {items.map(([rule, text]) => (
        <li key={rule} data-rule={rule} className={rules[rule] ? "done" : ""}>
          {text}
        </li>
      ))}
    </ul>
  );
}

/* --- v5 icon set: one stroke style, currentColor, no emoji UI --- */
const PATHS = {
  home: "M3 11.5 12 4l9 7.5M5.5 10v9h13v-9",
  files: "M4 7a2 2 0 0 1 2-2h4l2 2h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z",
  upload: "M12 19V6m0 0-5 5m5-5 5 5M4 21h16",
  share: "M13 5.5 20 12l-7 6.5v-4C7 14.5 4.5 16 3 19c0-6 3.5-10 10-10.5z",
  activity: "M4 19V5m0 14h16M8 15v-4m4 4V8m4 7v-6",
  settings: "M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM19 12a7 7 0 0 0-.1-1.2l2-1.5-2-3.4-2.3 1a7 7 0 0 0-2-1.2L14.2 3h-4l-.4 2.7a7 7 0 0 0-2 1.2l-2.3-1-2 3.4 2 1.5A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.5 2 3.4 2.3-1a7 7 0 0 0 2 1.2l.4 2.7h4l.4-2.7a7 7 0 0 0 2-1.2l2.3 1 2-3.4-2-1.5c.1-.4.1-.8.1-1.2z",
  info: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5m0-8.5v.01",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20.5 20.5 16.6 16.6",
  download: "M12 5v13m0 0 5-5m-5 5-5-5M4 21h16",
  pin: "M9 4h6l-1 7 3.5 3.5H6.5L10 11zM12 14.5V21",
  copy: "M9 9h10v11H9zM5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1",
  trash: "M4 7h16M9 7V4h6v3m-8 0 1 13h8l1-13M10 11v6m4-6v6",
  tag: "M3.5 12.5v-9h9L21 12l-8.5 8.5zM7.5 7.5h.01",
  x: "M6 6l12 12M18 6 6 18",
  check: "m4.5 12.5 5 5 10-11",
  lock: "M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5zM12 15v3",
  key: "M14.5 14.5A5 5 0 1 1 19.5 9.5a5 5 0 0 1-5 5zM14.5 14.5 4 21l-1-4 3-1-1-3 4.5-1.5",
  clock: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2.2 2.2L15.5 10",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
  logout: "M15 4h4v16h-4M10 8l-4 4 4 4M6 12h11",
  zap: "M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z",
  layers: "m12 3 9 5-9 5-9-5zM3 13l9 5 9-5",
  grid: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z",
  list: "M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01",
};

export function Icon({ name, size = 20 }) {
  return (
    <svg
      className="icon" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.7"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
    >
      <path d={PATHS[name] || PATHS.info} />
    </svg>
  );
}

/* File-type glyph: extension-aware, one visual language. */
export function fileKind(filename) {
  const ext = String(filename || "").split(".").pop().toLowerCase();
  if (["png", "jpg", "jpeg", "gif", "webp", "svg", "heic"].includes(ext)) return "IMG";
  if (["mp4", "mov", "mkv", "webm"].includes(ext)) return "VID";
  if (["mp3", "wav", "ogg", "flac", "m4a"].includes(ext)) return "AUD";
  if (ext === "pdf") return "PDF";
  if (["zip", "rar", "7z", "tar", "gz"].includes(ext)) return "ZIP";
  if (["doc", "docx", "txt", "md", "rtf", "odt"].includes(ext)) return "DOC";
  if (["xls", "xlsx", "csv", "ods"].includes(ext)) return "XLS";
  if (["ppt", "pptx", "odp"].includes(ext)) return "PPT";
  if (["js", "jsx", "ts", "py", "rs", "go", "java", "c", "cpp", "html", "css", "json"].includes(ext)) return "CODE";
  return (ext || "?").slice(0, 4).toUpperCase();
}

/* --- Toasts --- */
export function Toasts({ toasts, dismiss }) {
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={"toast " + (t.kind || "")}>
          <Icon name={t.kind === "error" ? "x" : "check"} size={16} />
          <span>{t.text}</span>
          <button type="button" className="toastx" aria-label="Dismiss"
            onClick={() => dismiss(t.id)}>
            <Icon name="x" size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

/* --- In-app dialog: confirm + prompt in one component.
   dialog = { title, body, input?: {label,type,placeholder,initial,
   allowEmpty}, confirmLabel, danger, resolve } --- */
export function AppDialog({ dialog, close }) {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);
  useEffect(() => {
    if (!dialog) return;
    setValue(dialog.input ? (dialog.input.initial || "") : "");
    const t = setTimeout(() => {
      if (inputRef.current) inputRef.current.focus();
    }, 40);
    function onKey(e) { if (e.key === "Escape") close(null); }
    document.addEventListener("keydown", onKey);
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); };
  }, [dialog, close]);
  if (!dialog) return null;
  const needsValue = dialog.input && !dialog.input.allowEmpty && !value.trim();
  return (
    <div className="scrim" onClick={() => close(null)}>
      <div className="dialog" role="dialog" aria-modal="true"
        aria-label={dialog.title} onClick={(e) => e.stopPropagation()}>
        <h3>{dialog.title}</h3>
        {dialog.body && <p className="muted">{dialog.body}</p>}
        {dialog.input && (
          <label>
            {dialog.input.label}
            <input
              ref={inputRef}
              type={dialog.input.type || "text"}
              placeholder={dialog.input.placeholder || ""}
              autoComplete="off"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !needsValue) close(value);
              }}
            />
          </label>
        )}
        <div className="dialogrow">
          <button type="button" className="ghost" onClick={() => close(null)}>
            Cancel
          </button>
          <button
            type="button"
            className={dialog.danger ? "dangerbtn" : ""}
            disabled={!!needsValue}
            onClick={() => close(dialog.input ? value : true)}
          >
            {dialog.confirmLabel || "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* Feature catalogue — the single source the landing page and the
   in-app About page both render, so the website always describes
   everything the app actually does. Only true claims. */
export const FEATURES = [
  ["lock", "AES-256-GCM encryption",
    "Every file is encrypted before it is stored — never plain text. Tampering is detected on download."],
  ["shield", "Browser encryption by default",
    "Files are encrypted in your browser with WebCrypto before upload, so the server never sees the plain file."],
  ["key", "Your password, your files",
    "Each file opens only with its file password (PBKDF2 key derivation, random salt per file)."],
  ["eye", "Fingerprint / Face ID unlock",
    "Register a WebAuthn passkey and unlock without typing. Password login always works as fallback."],
  ["check", "Optional two-factor auth",
    "TOTP authenticator codes with one-time backup codes. Off by default — your choice."],
  ["share", "Password share links",
    "Share a file with a link + password, expiry and download count. Revoke any time. No account needed to receive."],
  ["clock", "File versioning",
    "Uploading the same name keeps the old version. Download or restore any version."],
  ["pin", "Pin, organise, find fast",
    "Pin favourites on top, label + category + notes, search across all of them, sort and filter."],
  ["layers", "Bulk everything",
    "Select many files: pin, set category, make copies, download one ZIP, export a CSV list, delete."],
  ["upload", "Any file, up to 1 GB",
    "Drag and drop many files at once, any type, unlimited count, per-file progress."],
  ["zap", "Live sync",
    "Uploads, edits and deletes appear instantly in every open tab over WebSocket."],
  ["activity", "Audit log + storage usage",
    "Every upload, download, share and delete is recorded — export the log as CSV. Vault insights show your largest file, unorganised files and old-version storage."],
  ["settings", "Make it yours",
    "Theme, accent colour, app name, welcome message, density and profile photo — saved to your account."],
  ["shield", "Hardened by default",
    "Security headers, rate limiting, an in-app IP firewall and locked-down CORS on every response."],
];
