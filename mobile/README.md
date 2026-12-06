# 📱 FileVault — Mobile Apps (Enhancement 7)

## What is real right now

- **The PWA is real and installable today** on Android (Chrome/Edge →
  Install) and iOS (Safari → Share → Add to Home Screen). It works
  offline for the app shell, and it is the recommended way to use
  FileVault on a phone.
- **There is no native app on the Play Store or App Store yet.**
  Nothing here claims otherwise.

## What this folder is

A **Capacitor wrapper** — the standard way to turn this PWA into a
real native Android/iOS app, without rewriting it. The web app in
`../frontend/` is the app; Capacitor just puts a native shell around
it (with a real app icon, splash screen, and access to native
features later, e.g. biometric unlock).

## How to build a native app from here

Prerequisites: Node.js 18+, Android Studio (Android) or Xcode on a
Mac (iOS), and a FileVault backend reachable over HTTPS.

```bash
cd mobile
npm install

# Add the native platforms (once)
npx cap add android
npx cap add ios        # Mac only

# Sync the web app into the native projects, then open them
npx cap sync
npx cap open android   # builds in Android Studio
npx cap open ios       # builds in Xcode (Mac only)
```

> **Important:** the backend must be deployed on HTTPS for the
> mobile app to reach it, and the API base URL in the app must point
> at that server. On localhost the PWA works; a native build needs
> a reachable server. See the main README's deployment notes.

## What is still to do

- [ ] First real Android build (.apk/.aab) and test on a device
- [ ] First real iOS build and test on a device
- [ ] Biometric unlock (fingerprint / Face ID) via Capacitor
- [ ] Play Store / App Store listings — only after real device testing
