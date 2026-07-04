#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
export CODEX_HOME="$ROOT/.codex-home"
mkdir -p "$CODEX_HOME"

if ! command -v codex >/dev/null 2>&1; then
  echo "codex is missing. Install Codex using the official OpenAI docs, then retry." >&2
  exit 127
fi

exec codex "$@"
