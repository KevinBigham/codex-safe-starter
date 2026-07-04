#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODE="check"

for arg in "$@"; do
  case "$arg" in
    --check) MODE="check" ;;
    --install) MODE="install" ;;
    -h|--help)
      echo "Usage: ./scripts/bootstrap.sh [--check]"
      exit 0
      ;;
    *)
      echo "Unknown argument: $arg" >&2
      exit 2
      ;;
  esac
done

cd "$ROOT"

echo "Codex Safe Starter bootstrap ($MODE)"
echo "Root: $ROOT"
echo "OS: $(uname -s 2>/dev/null || echo unknown)"
echo "Shell: ${SHELL:-unknown}"

if [ "$MODE" = "install" ]; then
  echo "--install is intentionally not implemented. This bootstrap prints checks and next steps only."
fi

check_tool() {
  local name="$1"
  local required="$2"
  local hint="$3"
  if command -v "$name" >/dev/null 2>&1; then
    printf "ok: %s -> %s\n" "$name" "$(command -v "$name")"
  else
    printf "%s: %s missing\n" "$required" "$name"
    printf "  next: %s\n" "$hint"
  fi
}

check_tool git required "Install Git from https://git-scm.com/ or your OS package manager."
check_tool node required "Install Node.js 20+ from https://nodejs.org/ or your OS package manager."
check_tool npm required "Install npm with Node.js."
check_tool codex required "Install Codex using the official OpenAI docs for your platform."
check_tool rg recommended "Install ripgrep with Homebrew, apt, dnf, winget, or your package manager."
check_tool uv recommended "Install uv from https://docs.astral.sh/uv/ if Python tooling is needed."
check_tool gh recommended "Install GitHub CLI from https://cli.github.com/ if GitHub push/PR automation is needed."
check_tool docker optional "Install Docker only if a future benchmark requires containers."

mkdir -p .codex-home .cache .tmp

if [ -d ".codex-home-template" ]; then
  while IFS= read -r -d '' src; do
    rel="${src#.codex-home-template/}"
    dest=".codex-home/$rel"
    mkdir -p "$(dirname "$dest")"
    if [ ! -e "$dest" ]; then
      cp "$src" "$dest"
      echo "created: $dest"
    fi
  done < <(find .codex-home-template -type f -print0)
fi

echo
echo "Next:"
echo "  node scripts/doctor.mjs --ci"
echo "  node scripts/smoke.mjs"
echo "  ./scripts/codex-portable.sh"
