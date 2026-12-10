/* VAULT React app v4.0.0 — 3D cinematic design.
   Views: login → register → 2FA → dashboard (upload / recent /
   all files / settings panels). Talks to the FastAPI backend on
   the same origin. A Three.js cinematic scene (rotating gold
   vault door + gold dust, mouse parallax) plays behind the app:
   full "hero" mode on the auth views, calm "ambient" mode on
   the dashboard. If WebGL is unavailable the scene stays off
   and the CSS gradient takes over — nothing else changes.
   Features: JWT login + optional TOTP 2FA (off by default),
   browser biometric unlock (WebAuthn passkeys), file versions,
   share links, live sync over WebSocket, client-side WebCrypto
   encryption (default), multi-file upload, per-user appearance
   customization, username/password rules, storage usage
   indicator. No human check, no captcha. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { api, clearSession, getToken, getUser, setSession } from "./api";
import { CinemaCanvas } from "./CinemaCanvas";
import { Dashboard } from "./Dashboard";
import {
  DEFAULT_APPEARANCE,
  PasswordChecklist,
  Shield,
} from "./util";
import {
  loginWithPasskey,
  platformAuthenticatorAvailable,
} from "./webauthn";

/* --- Appearance / customization (v2.2.0, kept in v3.0.0) ---
   Defaults = the jet black + gold VAULT armor look. Saved per user
   on the server; a localStorage copy applies before login. Gold
   is the default accent; blue stays available as a choice. */
function loadLocalAppearance() {
  try {
    return {
      ...DEFAULT_APPEARANCE,
      ...JSON.parse(localStorage.getItem("fv_appearance") || "{}"),
    };
  } catch {
    return { ...DEFAULT_APPEARANCE };
  }
}

function applyAppearanceToDom(a) {
  const root = document.documentElement;
  let theme = a.theme;
  if (theme === "system") {
    theme = window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light" : "dark";
  }
  root.setAttribute("data-theme", theme);
  root.setAttribute("data-density", a.density);
  root.style.setProperty("--accent", a.accent);
  document.title = a.app_name;
  localStorage.setItem("fv_appearance", JSON.stringify(a));
}

export default function App() {
  const [view, setView] = useState(
    getToken() && getUser() ? "dashboard" : "login");
  const [username, setUsername] = useState(getUser());
  const [appearance, setAppearance] = useState(loadLocalAppearance);
  const [pending2fa, setPending2fa] = useState({ user: "", challenge: "" });
  const [biometricAvailable, setBiometricAvailable] = useState(false);

  const applyAppearance = useCallback((next) => {
    const merged = { ...DEFAULT_APPEARANCE, ...next };
    setAppearance(merged);
    applyAppearanceToDom(merged);
  }, []);

  useEffect(() => { applyAppearanceToDom(appearance); }, [appearance]);

  useEffect(() => {
    // "Unlock with fingerprint / Face ID" only shows when this
    // device actually has a platform authenticator. Otherwise the
    // button stays hidden and password login is the only way in.
    let cancelled = false;
    platformAuthenticatorAvailable().then((ok) => {
      if (!cancelled) setBiometricAvailable(ok);
    });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    const onChange = () => {
      if (appearance.theme === "system") applyAppearanceToDom(appearance);
    };
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [appearance]);

  const finishLogin = useCallback((user, accessToken) => {
    setSession(user, accessToken);
    setUsername(user);
    setView("dashboard");
  }, []);

  const doLogout = useCallback(() => {
    clearSession();
    setUsername("");
    setView("login");
  }, []);

  async function loadAppearanceFromServer() {
    if (!getToken()) return;
    try {
      const saved = await api("/api/settings/appearance");
      applyAppearance(saved);
    } catch { /* server look unavailable — keep the local copy */ }
  }

  useEffect(() => {
    if (view === "dashboard") loadAppearanceFromServer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  return (
    <main>
      {/* Cinematic 3D backdrop: hero mode on auth views, calm
          ambient mode once inside the dashboard. */}
      <CinemaCanvas mode={view === "dashboard" ? "ambient" : "hero"} />
      {view === "login" && (
        <LoginView
          appearance={appearance}
          biometricAvailable={biometricAvailable}
          onLogin={finishLogin}
          onNeed2fa={(user, challenge) => {
            setPending2fa({ user, challenge });
            setView("twofa");
          }}
          onGoRegister={() => setView("register")}
        />
      )}
      {view === "register" && (
        <RegisterView onDone={(name) => {
          setView("login");
        }} onBack={() => setView("login")} />
      )}
      {view === "twofa" && (
        <TwoFactorView
          pending={pending2fa}
          onLogin={finishLogin}
          onBack={() => setView("login")}
        />
      )}
      {view === "dashboard" && (
        <Dashboard
          username={username}
          appearance={appearance}
          applyAppearance={applyAppearance}
          onLogout={doLogout}
        />
      )}
    </main>
  );
}

/* --- Login --- */
function LoginView({ appearance, biometricAvailable, onLogin, onNeed2fa, onGoRegister }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function doLogin() {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const out = await api("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.trim(), password }),
      });
      if (out.requires_2fa) {
        onNeed2fa(user.trim(), out.challenge_token || "");
        return;
      }
      onLogin(user.trim(), out.access_token);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function doBiometricLogin() {
    const name = user.trim();
    if (!name) {
      setError("Enter your username first, then unlock with fingerprint / Face ID.");
      return;
    }
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const out = await loginWithPasskey(api, name);
      if (out.requires_2fa) {
        onNeed2fa(name, out.challenge_token || "");
        return;
      }
      onLogin(name, out.access_token);
    } catch (e) {
      // A cancelled prompt or a missing passkey is not a lockout:
      // the password box is right there.
      if (e && e.name === "NotAllowedError") {
        setError("Biometric unlock was cancelled — log in with your password instead.");
      } else {
        setError(e.message || "Biometric unlock failed — log in with your password instead.");
      }
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="view-login" className="view">
      <div className="auth">
        <p className="num">01 / Sign in</p>
        <Shield />
        <h1 id="appTitle">{appearance.app_name}</h1>
        <p className="tagline">ARMORED &middot; SECURE &middot; YOURS</p>
        <label>
          Username
          <input
            id="username"
            autoComplete="username"
            placeholder="Username"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") doLogin(); }}
          />
        </label>
        <label>
          Password
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") doLogin(); }}
          />
        </label>
        <p id="loginMsg" className="ok">{notice}</p>
        <p id="authError" className="error">{error}</p>
        <button id="loginBtn" type="button" onClick={doLogin} disabled={busy}>
          Log in
        </button>
        {biometricAvailable && (
          <button
            id="biometricLoginBtn"
            type="button"
            className="ghost"
            onClick={doBiometricLogin}
            disabled={busy}
          >
            Unlock with fingerprint / Face ID
          </button>
        )}
        <button id="registerGoBtn" type="button" className="ghost" onClick={onGoRegister}>
          Register
        </button>
      </div>
    </section>
  );
}

/* --- Register --- */
function RegisterView({ onDone, onBack }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [avail, setAvail] = useState("");
  const [error, setError] = useState("");
  const timer = useRef(null);

  function checkUsername(name) {
    if (name.trim().length < 3) { setAvail(""); return; }
    api("/api/auth/username-available?username=" + encodeURIComponent(name.trim()))
      .then((out) => {
        setAvail(out.available
          ? out.username + " is available"
          : (out.reason || "Username is not available."));
      })
      .catch(() => { /* availability is a hint, not a blocker */ });
  }

  async function doRegister() {
    setError("");
    try {
      await api("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.trim(), password }),
      });
      onDone(user.trim());
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <section id="view-register" className="view">
      <div className="auth">
        <p className="num">02 / Register</p>
        <h1>Create an account</h1>
        <label>
          Username
          <input
            id="regUsername"
            autoComplete="username"
            placeholder="Username"
            value={user}
            onChange={(e) => {
              setUser(e.target.value);
              clearTimeout(timer.current);
              timer.current = setTimeout(
                () => checkUsername(e.target.value), 400);
            }}
          />
        </label>
        <p id="regUserAvail" className="muted">{avail}</p>
        <label>
          Password
          <input
            id="regPassword"
            type="password"
            autoComplete="new-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>
        <PasswordChecklist password={password} id="pwChecklist" />
        <p id="regError" className="error">{error}</p>
        <button id="registerBtn" type="button" onClick={doRegister}>
          Register
        </button>
        <button id="backToLoginBtn" type="button" className="ghost" onClick={onBack}>
          Back to log in
        </button>
      </div>
    </section>
  );
}

/* --- Two-factor code --- */
function TwoFactorView({ pending, onLogin, onBack }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  async function do2faLogin() {
    setError("");
    try {
      const body = { challenge_token: pending.challenge || undefined,
                     username: pending.user };
      if (/^\d{6}$/.test(code.trim())) body.code = code.trim();
      else body.backup_code = code.trim();
      const out = await api("/api/auth/login/2fa", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      onLogin(pending.user, out.access_token);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <section id="view-twofa" className="view">
      <div className="auth">
        <p className="num">03 / Two-factor code</p>
        <h1>Enter your code</h1>
        <p className="muted">Authenticator app code, or a backup code.</p>
        <label>
          Code
          <input
            id="twoFaCode"
            inputMode="numeric"
            placeholder="123456"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") do2faLogin(); }}
          />
        </label>
        <p id="twoFaError" className="error">{error}</p>
        <button id="twoFaBtn" type="button" onClick={do2faLogin}>
          Verify &amp; log in
        </button>
        <button id="twoFaBackBtn" type="button" className="ghost" onClick={onBack}>
          Back to log in
        </button>
      </div>
    </section>
  );
}
