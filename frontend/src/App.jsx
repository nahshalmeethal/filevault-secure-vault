/* VAULT React app v5.0.0 — landing + auth + app shell.
   v5 reimagines the front door: the login view is now a real
   landing page that presents everything FileVault is and does
   (features, security, how it works) beside the sign-in card,
   so everything regarding the application is on the website.
   Auth itself is unchanged: JWT login, optional TOTP 2FA (off
   by default), WebAuthn passkey unlock, no human check, no
   captcha. The cinematic 3D scene stays as backdrop (hero on
   auth views, ambient in the app) with a CSS fallback. */
import React, { useCallback, useEffect, useRef, useState } from "react";
import { api, clearSession, getToken, getUser, setSession } from "./api";
import { CinemaCanvas } from "./CinemaCanvas";
import { Dashboard } from "./Dashboard";
import {
  DEFAULT_APPEARANCE,
  FEATURES,
  Icon,
  PasswordChecklist,
  Shield,
} from "./util";
import {
  loginWithPasskey,
  platformAuthenticatorAvailable,
} from "./webauthn";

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
  document.title = a.app_name + " — Secure File Vault";
  localStorage.setItem("fv_appearance", JSON.stringify(a));
}

export default function App() {
  const [view, setView] = useState(
    getToken() && getUser() ? "dashboard" : "login");
  const [username, setUsername] = useState(getUser());
  const [appearance, setAppearance] = useState(loadLocalAppearance);
  const [pending2fa, setPending2fa] = useState({ user: "", challenge: "" });
  const [biometricAvailable, setBiometricAvailable] = useState(false);
  const [registeredName, setRegisteredName] = useState("");

  const applyAppearance = useCallback((next) => {
    const merged = { ...DEFAULT_APPEARANCE, ...next };
    setAppearance(merged);
    applyAppearanceToDom(merged);
  }, []);

  useEffect(() => { applyAppearanceToDom(appearance); }, [appearance]);

  useEffect(() => {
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
    window.scrollTo({ top: 0 });
  }, []);

  const doLogout = useCallback(() => {
    clearSession();
    setUsername("");
    setView("login");
  }, []);

  async function loadAppearanceFromServer() {
    if (!getToken()) return;
    try {
      applyAppearance(await api("/api/settings/appearance"));
    } catch { /* keep the local copy */ }
  }

  useEffect(() => {
    if (view === "dashboard") loadAppearanceFromServer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view]);

  return (
    <main className={view === "dashboard" ? "appmain-wrap" : "landing-wrap"}>
      <CinemaCanvas mode={view === "dashboard" ? "ambient" : "hero"} />
      {view === "login" && (
        <LoginView
          appearance={appearance}
          biometricAvailable={biometricAvailable}
          registeredName={registeredName}
          onLogin={finishLogin}
          onNeed2fa={(user, challenge) => {
            setPending2fa({ user, challenge });
            setView("twofa");
          }}
          onGoRegister={() => setView("register")}
        />
      )}
      {view === "register" && (
        <RegisterView
          appearance={appearance}
          onDone={(name) => {
            setRegisteredName(name);
            setView("login");
          }}
          onBack={() => setView("login")}
        />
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

/* --- Landing + login: the whole product on one page --- */
function LoginView({ appearance, biometricAvailable, registeredName, onLogin, onNeed2fa, onGoRegister }) {
  const [user, setUser] = useState(registeredName || "");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function doLogin() {
    if (!user.trim() || !password) {
      setError("Enter your username and password.");
      return;
    }
    setError("");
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
    setBusy(true);
    try {
      const out = await loginWithPasskey(api, name);
      if (out.requires_2fa) {
        onNeed2fa(name, out.challenge_token || "");
        return;
      }
      onLogin(name, out.access_token);
    } catch (e) {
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
    <section id="view-login" className="view landing">
      <header className="landingtop">
        <span className="brand"><Shield small /><span>{appearance.app_name}</span></span>
        <nav aria-label="Page">
          <a href="#features">Features</a>
          <a href="#security">Security</a>
          <a href="#how">How it works</a>
        </nav>
        <button type="button" className="ghost small" onClick={onGoRegister}>
          Create account
        </button>
      </header>

      <div className="hero">
        <div className="herocopy">
          <p className="num">FileVault v5.0.2 · Secure file vault</p>
          <h1 id="appTitle" className="herotitle">{appearance.app_name}</h1>
          <p className="tagline">ARMORED · SECURE · YOURS</p>
          <p className="herolede">
            Your files, encrypted before they are stored — and opened
            only with your file password. Browser encryption by
            default, fingerprint unlock, password share links, version
            history and live sync. A website, nothing to install.
          </p>
          <ul className="heropoints">
            <li><Icon name="lock" size={17} /> AES-256-GCM, encrypted in your browser first</li>
            <li><Icon name="eye" size={17} /> Fingerprint / Face ID + optional 2FA</li>
            <li><Icon name="share" size={17} /> Password share links, versions, audit log</li>
            <li><Icon name="upload" size={17} /> Any file type, up to 1 GB, unlimited count</li>
          </ul>
        </div>

        <div className="auth">
          <Shield />
          <h2 className="authtitle">Welcome back</h2>
          <p className="muted">Sign in to your vault.</p>
          {registeredName && (
            <p className="ok" role="status">
              Account created for {registeredName} — log in to open your vault.
            </p>
          )}
          <form onSubmit={(e) => { e.preventDefault(); doLogin(); }}>
            <label>
              Username
              <input
                id="username"
                autoComplete="username"
                placeholder="Username"
                value={user}
                onChange={(e) => setUser(e.target.value)}
              />
            </label>
            <label>
              Password
              <span className="pwrow">
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button type="button" className="ghost small pwshow"
                  aria-label={showPw ? "Hide password" : "Show password"}
                  onClick={() => setShowPw((s) => !s)}>
                  <Icon name="eye" size={16} />
                </button>
              </span>
            </label>
            {error && <p id="authError" className="error" role="alert">{error}</p>}
            <button id="loginBtn" type="submit" disabled={busy}>
              {busy ? "Opening your vault…" : "Log in"}
            </button>
          </form>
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
          <p className="authswitch">
            New here?{" "}
            <button id="registerGoBtn" type="button" className="linkbtn" onClick={onGoRegister}>
              Create an account
            </button>
          </p>
          <p className="muted small">No captcha. No tracking. Your password never leaves this page unencrypted.</p>
        </div>
      </div>

      <section id="features" className="landingsection">
        <p className="num">Everything inside</p>
        <h2>One vault. Every tool combined.</h2>
        <div className="featuregrid">
          {FEATURES.map(([icon, title, body]) => (
            <article key={title} className="featurecard">
              <span className="featureicon"><Icon name={icon} size={20} /></span>
              <h3>{title}</h3>
              <p className="muted">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="security" className="landingsection">
        <p className="num">Security</p>
        <h2>Built like a vault, honest about limits.</h2>
        <div className="featuregrid three">
          <article className="featurecard">
            <h3>Encryption</h3>
            <p className="muted">
              AES-256-GCM authenticated encryption with PBKDF2 key
              derivation and a random salt per file. Browser-side
              WebCrypto encryption is the default, so the server
              stores only ciphertext.
            </p>
          </article>
          <article className="featurecard">
            <h3>Access</h3>
            <p className="muted">
              JWT sessions, optional TOTP two-factor auth with backup
              codes, WebAuthn passkeys (only the public key is stored),
              rate limiting and an in-app IP firewall.
            </p>
          </article>
          <article className="featurecard">
            <h3>Honest limit</h3>
            <p className="muted">
              Forget a file password and that file cannot be recovered
              by anyone — including us. That is the design working as
              intended. Keep file passwords somewhere safe.
            </p>
          </article>
        </div>
      </section>

      <section id="how" className="landingsection">
        <p className="num">How it works</p>
        <h2>Three steps, then it just works.</h2>
        <ol className="steps big">
          <li><strong>Create your account</strong> — username + strong password, no captcha.</li>
          <li><strong>Upload with a file password</strong> — drag, drop, encrypted in your browser first.</li>
          <li><strong>Open, share, organise</strong> — download with the file password, share by link, pin and categorise, restore old versions.</li>
        </ol>
        <button type="button" className="heroccta" onClick={onGoRegister}>
          Create your vault
        </button>
      </section>
    </section>
  );
}

/* --- Register --- */
function RegisterView({ appearance, onDone, onBack }) {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [avail, setAvail] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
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
    setBusy(true);
    try {
      await api("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: user.trim(), password }),
      });
      onDone(user.trim());
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="view-register" className="view authpage">
      <div className="auth">
        <p className="num">Create account</p>
        <Shield />
        <h2 className="authtitle">Open your vault</h2>
        <p className="muted">
          Join {appearance.app_name} — encrypted storage, share links,
          versions and fingerprint unlock, free in your browser.
        </p>
        <form onSubmit={(e) => { e.preventDefault(); doRegister(); }}>
          <label>
            Username
            <input
              id="regUsername"
              autoComplete="username"
              placeholder="3–30 characters"
              value={user}
              onChange={(e) => {
                setUser(e.target.value);
                clearTimeout(timer.current);
                timer.current = setTimeout(
                  () => checkUsername(e.target.value), 400);
              }}
            />
          </label>
          <p id="regUserAvail" className="muted" aria-live="polite">{avail}</p>
          <label>
            Password
            <input
              id="regPassword"
              type="password"
              autoComplete="new-password"
              placeholder="Strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <PasswordChecklist password={password} id="pwChecklist" />
          {error && <p id="regError" className="error" role="alert">{error}</p>}
          <button id="registerBtn" type="submit" disabled={busy}>
            {busy ? "Creating…" : "Register"}
          </button>
        </form>
        <p className="authswitch">
          Already have a vault?{" "}
          <button id="backToLoginBtn" type="button" className="linkbtn" onClick={onBack}>
            Back to log in
          </button>
        </p>
      </div>
    </section>
  );
}

/* --- Two-factor code --- */
function TwoFactorView({ pending, onLogin, onBack }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function do2faLogin() {
    setError("");
    setBusy(true);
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
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="view-twofa" className="view authpage">
      <div className="auth">
        <p className="num">Two-factor code</p>
        <Shield />
        <h2 className="authtitle">Enter your code</h2>
        <p className="muted">Authenticator app code, or a backup code.</p>
        <form onSubmit={(e) => { e.preventDefault(); do2faLogin(); }}>
          <label>
            Code
            <input
              id="twoFaCode"
              inputMode="numeric"
              autoComplete="one-time-code"
              placeholder="123456"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </label>
          {error && <p id="twoFaError" className="error" role="alert">{error}</p>}
          <button id="twoFaBtn" type="submit" disabled={busy}>
            {busy ? "Verifying…" : "Verify & log in"}
          </button>
        </form>
        <button id="twoFaBackBtn" type="button" className="ghost" onClick={onBack}>
          Back to log in
        </button>
      </div>
    </section>
  );
}
