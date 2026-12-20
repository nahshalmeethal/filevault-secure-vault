/* VAULT React app v5.0.0 — Settings, grouped into Profile /
   Security / Appearance cards: profile photo, username and
   password change, optional TOTP 2FA, fingerprint / Face ID
   passkeys, appearance customization. Recent activity moved
   to its own Activity view in v5. Dialogs are in-app. */
import React, { useEffect, useRef, useState } from "react";
import { api, authedFetch, setSession } from "./api";
import { ACCENTS, DEFAULT_APPEARANCE, PasswordChecklist } from "./util";
import {
  platformAuthenticatorAvailable,
  registerPasskey,
  webauthnSupported,
} from "./webauthn";

export function SettingsPanel({ username, appearance, applyAppearance, avatarUrl, onAvatarChanged, onClose, notify, confirmAction, promptAction }) {
  const [displayName, setDisplayName] = useState(username);
  const [avatarMsg, setAvatarMsg] = useState("PNG, JPEG, GIF or WebP, max 2 MB.");
  const [newUsername, setNewUsername] = useState("");
  const [usernamePassword, setUsernamePassword] = useState("");
  const [usernameMsg, setUsernameMsg] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [pwChangeMsg, setPwChangeMsg] = useState("");
  const [customMsg, setCustomMsg] = useState("");
  const [twoFaStatus, setTwoFaStatus] = useState("Loading…");
  const [twoFaSetup, setTwoFaSetup] = useState(null);
  const [twoFaEnableCode, setTwoFaEnableCode] = useState("");
  const [twoFaSetupError, setTwoFaSetupError] = useState("");
  const [twoFaBackup, setTwoFaBackup] = useState("");
  const [passkeys, setPasskeys] = useState([]);
  const [passkeySupported, setPasskeySupported] = useState(false);
  const [passkeyMsg, setPasskeyMsg] = useState("");
  const avatarInput = useRef(null);

  async function refresh2faStatus() {
    try {
      const st = await api("/api/auth/2fa/status");
      setTwoFaStatus(st.totp_enabled
        ? "2FA is on — login asks for a code after your password."
        : "2FA is off. Turn it on for extra protection — or leave it off.");
    } catch {
      setTwoFaStatus("Could not load 2FA status.");
    }
  }

  async function refreshPasskeys() {
    try {
      setPasskeys(await api("/api/auth/webauthn/credentials"));
    } catch {
      setPasskeys([]);
    }
  }

  useEffect(() => {
    refresh2faStatus();
    refreshPasskeys();
    let cancelled = false;
    platformAuthenticatorAvailable().then((ok) => {
      if (!cancelled) setPasskeySupported(ok);
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function uploadAvatar() {
    const file = avatarInput.current && avatarInput.current.files[0];
    if (!file) { setAvatarMsg("Choose an image first."); return; }
    if (file.size > 2 * 1024 * 1024) {
      setAvatarMsg("That image is over 2 MB — pick a smaller one.");
      return;
    }
    setAvatarMsg("Uploading…");
    try {
      const fd = new FormData();
      fd.append("avatar", file);
      const res = await authedFetch("/api/settings/avatar", {
        method: "POST", body: fd,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || "Upload failed.");
      setAvatarMsg("Photo saved.");
      avatarInput.current.value = "";
      onAvatarChanged();
    } catch (e) {
      setAvatarMsg(e.message);
    }
  }

  async function changeUsername() {
    setUsernameMsg("");
    if (!newUsername.trim() || !usernamePassword) {
      setUsernameMsg("Enter a new username and your password.");
      return;
    }
    const ok = await confirmAction({
      title: "Change username?",
      body: "Your old username will become free — anyone can take it "
        + "after this. Change your username to " + newUsername.trim() + "?",
      confirmLabel: "Change username",
    });
    if (!ok) return;
    try {
      const res = await api("/api/auth/change-username", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          new_username: newUsername.trim(), password: usernamePassword,
        }),
      });
      // The old token names the old username — use the fresh one.
      setSession(res.username, res.access_token);
      setDisplayName(res.username);
      setNewUsername("");
      setUsernamePassword("");
      setUsernameMsg("Username changed to " + res.username
        + ". Your old username is now free for anyone to take.");
    } catch (e) {
      setUsernameMsg(e.message);
    }
  }

  async function changePassword() {
    setPwChangeMsg("");
    try {
      await api("/api/auth/change-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          current_password: currentPassword,
          new_password: newPassword,
        }),
      });
      setPwChangeMsg("Password changed.");
      setCurrentPassword("");
      setNewPassword("");
    } catch (e) {
      setPwChangeMsg(e.message);
    }
  }

  async function saveAppearance(value) {
    try {
      const saved = await api("/api/settings/appearance", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(value || appearance),
      });
      applyAppearance(saved);
      setCustomMsg("Saved.");
    } catch (e) {
      setCustomMsg(e.message);
    }
  }

  async function setup2fa() {
    try {
      const out = await api("/api/auth/2fa/setup", { method: "POST" });
      setTwoFaSetup(out);
    } catch (e) {
      setTwoFaSetupError(e.message);
    }
  }

  async function enable2fa() {
    try {
      const out = await api("/api/auth/2fa/enable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: twoFaEnableCode.trim() }),
      });
      setTwoFaBackup("Backup codes (save them now, each works once): "
        + out.backup_codes.join(", "));
      refresh2faStatus();
    } catch (e) {
      setTwoFaSetupError(e.message);
    }
  }

  async function disable2fa() {
    const password = await promptAction({
      title: "Turn off 2FA",
      body: "Enter your account password, or leave it empty to use an authenticator code instead.",
      input: { label: "Account password", type: "password", allowEmpty: true },
      confirmLabel: "Continue",
    });
    if (password === null) return;
    try {
      const code = password ? "" : await promptAction({
        title: "Turn off 2FA",
        input: { label: "Authenticator code", placeholder: "123456" },
        confirmLabel: "Turn off 2FA",
      });
      if (!password && !code) return;
      const body = password ? { password } : { code };
      await api("/api/auth/2fa/disable", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      refresh2faStatus();
    } catch (e) {
      notify(e.message, "error");
    }
  }

  async function doRegisterPasskey() {
    setPasskeyMsg("");
    try {
      const id = await registerPasskey(api);
      setPasskeyMsg("Fingerprint / Face ID registered — you can now unlock with it from the login page.");
      refreshPasskeys();
      return id;
    } catch (e) {
      if (e && e.name === "NotAllowedError") {
        setPasskeyMsg("Registration was cancelled — try again when ready.");
      } else {
        setPasskeyMsg(e.message || "Could not register — this device or browser may not support it.");
      }
      return null;
    }
  }

  async function removePasskey(credentialId) {
    const ok = await confirmAction({
      title: "Remove this passkey?",
      body: "Password login still works.",
      confirmLabel: "Remove",
      danger: true,
    });
    if (!ok) return;
    try {
      await api("/api/auth/webauthn/credentials/"
        + encodeURIComponent(credentialId), { method: "DELETE" });
      refreshPasskeys();
    } catch (e) {
      setPasskeyMsg(e.message);
    }
  }

  return (
    <div id="panel-settings" className="panel">
      <div className="panelhead">
        <div>
          <p className="num">Settings</p>
          <h2>Yours.</h2>
          <p className="muted lede">Profile, security and appearance — grouped, saved to your account.</p>
        </div>
        <button id="closeSettingsBtn" type="button" className="ghost" onClick={onClose}>Back</button>
      </div>
      <p className="muted" id="whoami">Signed in as {displayName}</p>

      <section className="settingscard" aria-label="Profile">
      <h3>Profile</h3>
      <div className="account">
        {avatarUrl && (
          <img id="avatarBig" className="avatar big" alt="Profile photo" src={avatarUrl} />
        )}
        <div>
          <label>
            Profile photo
            <input
              id="avatarInput"
              ref={avatarInput}
              type="file"
              accept="image/png,image/jpeg,image/gif,image/webp"
            />
          </label>
          <p id="avatarMsg" className="muted">{avatarMsg}</p>
          <button id="avatarBtn" type="button" className="ghost" onClick={uploadAvatar}>
            Upload photo
          </button>
        </div>
      </div>

      <h4>Change username</h4>
      <p className="muted">Your username can be changed. Your old
      username becomes free — anyone can take it, including you
      if you change back.</p>
      <label>
        New username
        <input
          id="newUsername"
          autoComplete="off"
          placeholder="New username"
          value={newUsername}
          onChange={(e) => setNewUsername(e.target.value)}
        />
      </label>
      <label>
        Your password
        <input
          id="usernamePassword"
          type="password"
          autoComplete="current-password"
          placeholder="To confirm the change"
          value={usernamePassword}
          onChange={(e) => setUsernamePassword(e.target.value)}
        />
      </label>
      <p id="usernameMsg" className="muted">{usernameMsg}</p>
      <button id="changeUsernameBtn" type="button" className="ghost" onClick={changeUsername}>
        Change username
      </button>

      <h4>Change password</h4>
      </section>

      <section className="settingscard" aria-label="Appearance">
      <label>
        Current password
        <input
          id="currentPassword"
          type="password"
          autoComplete="current-password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
        />
      </label>
      <label>
        New password
        <input
          id="newPassword"
          type="password"
          autoComplete="new-password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </label>
      <PasswordChecklist password={newPassword} id="newPwChecklist" />
      <p id="pwChangeMsg" className="muted">{pwChangeMsg}</p>
      <button id="changePwBtn" type="button" className="ghost" onClick={changePassword}>
        Change password
      </button>

      <h3>Appearance</h3>
      <label>
        Theme
        <select
          id="themeSelect"
          value={appearance.theme}
          onChange={(e) => applyAppearance({ ...appearance, theme: e.target.value })}
        >
          <option value="dark">Dark</option>
          <option value="light">Light</option>
          <option value="system">System</option>
        </select>
      </label>
      <label>Accent colour</label>
      <div id="swatches" className="swatches">
        {ACCENTS.map((color) => (
          <button
            key={color}
            type="button"
            className={appearance.accent.toLowerCase() === color.toLowerCase() ? "swatch selected" : "swatch"}
            style={{ background: color }}
            title={color}
            onClick={() => applyAppearance({ ...appearance, accent: color })}
          />
        ))}
      </div>
      <label>
        Custom accent
        <input
          id="accentInput"
          type="color"
          value={appearance.accent}
          onChange={(e) => applyAppearance({ ...appearance, accent: e.target.value })}
        />
      </label>
      <label>
        App name
        <input
          id="appNameInput"
          maxLength="40"
          placeholder="VAULT"
          value={appearance.app_name}
          onChange={(e) => applyAppearance({ ...appearance, app_name: e.target.value || "VAULT" })}
        />
      </label>
      <label>
        Welcome message
        <input
          id="welcomeInput"
          maxLength="200"
          placeholder="Armored vault — your files, locked down."
          value={appearance.welcome_message}
          onChange={(e) => applyAppearance({ ...appearance, welcome_message: e.target.value })}
        />
      </label>
      <label>
        Layout density
        <select
          id="densitySelect"
          value={appearance.density}
          onChange={(e) => applyAppearance({ ...appearance, density: e.target.value })}
        >
          <option value="comfortable">Comfortable</option>
          <option value="compact">Compact</option>
        </select>
      </label>
      <p id="customMsg" className="muted">{customMsg}</p>
      <div className="row">
        <button id="saveCustomBtn" type="button" onClick={saveAppearance}>Save my look</button>
        <button
          id="resetCustomBtn"
          type="button"
          className="ghost"
          onClick={async () => {
            applyAppearance({ ...DEFAULT_APPEARANCE });
            await saveAppearance({ ...DEFAULT_APPEARANCE });
            setCustomMsg("Reset to the default VAULT look.");
          }}
        >
          Reset to defaults
        </button>
      </div>

      </section>

      <section className="settingscard" aria-label="Security">
      <h3>Security</h3>
      <h4>Two-factor authentication</h4>
      <p className="muted" id="twoFaStatus">{twoFaStatus}</p>
      <div className="row">
        <button id="twoFaSetupBtn" type="button" className="ghost" onClick={setup2fa}>
          Turn on 2FA
        </button>
        <button id="twoFaDisableBtn" type="button" className="ghost" onClick={disable2fa}>
          Turn off 2FA
        </button>
      </div>
      {twoFaSetup && (
        <div id="twoFaSetupBox">
          <p className="muted">Scan the QR code in your authenticator app, or type the secret in by hand. Then enter the 6-digit code to turn 2FA on.</p>
          {twoFaSetup.qr_png_base64 && (
            <img id="twoFaQr" alt="2FA QR code" className="qr" src={"data:image/png;base64," + twoFaSetup.qr_png_base64} />
          )}
          <p>Secret: <code id="twoFaSecret">{twoFaSetup.secret}</code></p>
          <label>
            Authenticator code
            <input
              id="twoFaEnableCode"
              inputMode="numeric"
              placeholder="123456"
              value={twoFaEnableCode}
              onChange={(e) => setTwoFaEnableCode(e.target.value)}
            />
          </label>
          <p id="twoFaSetupError" className="error">{twoFaSetupError}</p>
          <button id="twoFaEnableBtn" type="button" onClick={enable2fa}>Turn on 2FA</button>
          <p id="twoFaBackup" className="muted">{twoFaBackup}</p>
        </div>
      )}

      <h4>Fingerprint / Face ID</h4>
      <p className="muted">
        Unlock with your fingerprint or Face ID instead of typing your
        password. Your password still works, and so does 2FA if it is on.
      </p>
      {!webauthnSupported() ? (
        <p className="muted" id="passkeyUnavailable">
          This browser does not support fingerprint / Face ID unlock —
          password login still works.
        </p>
      ) : !passkeySupported ? (
        <p className="muted" id="passkeyUnavailable">
          No fingerprint reader or Face ID was found on this device —
          password login still works.
        </p>
      ) : (
        <div>
          <button id="passkeyRegisterBtn" type="button" className="ghost" onClick={doRegisterPasskey}>
            Register fingerprint / Face ID
          </button>
          <p id="passkeyMsg" className="muted">{passkeyMsg}</p>
          <ul id="passkeyList" className="filelist">
            {passkeys.map((p) => (
              <li key={p.credential_id}>
                <span className="name">{p.name || "Fingerprint / Face ID"}</span>
                <span className="meta">
                  Added {String(p.created_at || "").slice(0, 10)}
                </span>
                <button type="button" className="danger" onClick={() => removePasskey(p.credential_id)}>
                  Remove
                </button>
              </li>
            ))}
            {!passkeys.length && (
              <li className="muted">No passkey registered yet.</li>
            )}
          </ul>
        </div>
      )}

      </section>
    </div>
  );
}
