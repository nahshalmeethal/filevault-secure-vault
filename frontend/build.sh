#!/usr/bin/env bash
# FileVault — build the React frontend (v4.0.0).
#
# Usage (from anywhere):
#   frontend/build.sh
#
# What it does: installs the frontend dependencies with npm (only
# when node_modules is missing) and bundles frontend/src/index.jsx
# with esbuild into frontend/dist/bundle.js, which the FastAPI
# backend serves as a static file. No Node runtime is needed in
# production — the built bundle is plain JavaScript, checked into
# the repo (frontend/dist/ is NOT git-ignored).
#
# Rebuild after any change under frontend/src/:
#   frontend/build.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"

if ! command -v node >/dev/null 2>&1; then
    echo "error: node is not installed (need Node 18+ to build the frontend)" >&2
    exit 1
fi
if ! command -v npm >/dev/null 2>&1; then
    echo "error: npm is not installed" >&2
    exit 1
fi

cd "$ROOT"
if [ ! -x "node_modules/.bin/esbuild" ]; then
    echo "Installing frontend dependencies ..."
    npm ci --no-audit --no-fund
fi

echo "Bundling React app ..."
./node_modules/.bin/esbuild src/index.jsx \
    --bundle --minify --jsx=automatic \
    --outfile=dist/bundle.js

echo "Built frontend/dist/bundle.js ($(wc -c < dist/bundle.js) bytes)"
