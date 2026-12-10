/* VAULT React app v4.1.0 — shared helpers: appearance defaults,
   password rules, byte formatting, the gold shield mark. */
import React from "react";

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
  if (n < 1024) return n + " B";
  if (n < 1024 * 1024) return (n / 1024).toFixed(1) + " KB";
  if (n < 1024 * 1024 * 1024) return (n / 1024 / 1024).toFixed(1) + " MB";
  return (n / 1024 / 1024 / 1024).toFixed(2) + " GB";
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
