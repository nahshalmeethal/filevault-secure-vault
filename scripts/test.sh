#!/usr/bin/env bash
# FileVault — run the end-to-end test suite (v3.0.0).
#
# Usage (from anywhere):
#   scripts/test.sh
#
# What it does: creates .venv in the repo root if it is missing and
# installs backend/requirements.txt, then runs
#   python3 tests/run_tests.py
# and passes that command's exit code through (0 = all checks
# passed). The suite starts its own test server on 127.0.0.1:8001
# with a throwaway storage directory, so it never touches your
# real vault data.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VENV="$ROOT/.venv"
PY="$VENV/bin/python"

if ! command -v python3 >/dev/null 2>&1; then
    echo "error: python3 is not installed (need Python 3.10+)" >&2
    exit 1
fi

if [ ! -x "$PY" ]; then
    echo "Creating virtual environment at $VENV ..."
    python3 -m venv "$VENV"
    echo "Installing dependencies ..."
    "$PY" -m pip install -q -r "$ROOT/backend/requirements.txt"
elif ! "$PY" -c "import httpx" 2>/dev/null; then
    echo "Installing dependencies ..."
    "$PY" -m pip install -q -r "$ROOT/backend/requirements.txt"
fi

cd "$ROOT"
exec "$PY" tests/run_tests.py
