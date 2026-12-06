#!/usr/bin/env bash
# FileVault — start the server (v2.3.1).
#
# Usage (from anywhere):
#   scripts/start.sh            start on port 8000 (0.0.0.0)
#   FILEVAULT_PORT=9000 scripts/start.sh
#   scripts/start.sh --check    set up only, do not start the server
#
# What it does: checks python3 exists, creates .venv in the repo root
# if it is missing, installs backend/requirements.txt, then runs the
# same start command as render.yaml:
#   uvicorn app.main:app --host 0.0.0.0 --port <port> --app-dir backend
# The website is served by the backend itself, so there is no
# separate frontend build step. Stop with Ctrl-C.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VENV="$ROOT/.venv"
PY="$VENV/bin/python"
PORT="${FILEVAULT_PORT:-${PORT:-8000}}"

if [ "${1:-}" = "--check" ]; then
    CHECK_ONLY=1
else
    CHECK_ONLY=0
fi

if ! command -v python3 >/dev/null 2>&1; then
    echo "error: python3 is not installed (need Python 3.10+)" >&2
    exit 1
fi

if [ ! -x "$PY" ]; then
    echo "Creating virtual environment at $VENV ..."
    python3 -m venv "$VENV"
    echo "Installing dependencies ..."
    "$PY" -m pip install -q -r "$ROOT/backend/requirements.txt"
elif ! "$PY" -c "import uvicorn" 2>/dev/null; then
    echo "Installing dependencies ..."
    "$PY" -m pip install -q -r "$ROOT/backend/requirements.txt"
fi

if [ "$CHECK_ONLY" = "1" ]; then
    echo "FileVault is set up. Server not started (--check)."
    exit 0
fi

echo "Starting FileVault on http://0.0.0.0:$PORT ..."
cd "$ROOT/backend"
exec "$PY" -m uvicorn app.main:app --host 0.0.0.0 --port "$PORT" --app-dir backend
