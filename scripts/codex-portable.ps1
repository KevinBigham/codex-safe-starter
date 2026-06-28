$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$env:CODEX_HOME = Join-Path $Root ".codex-home"
New-Item -ItemType Directory -Force $env:CODEX_HOME | Out-Null

$codex = Get-Command codex -ErrorAction SilentlyContinue
if (!$codex) {
  Write-Error "codex is missing. Install Codex using the official OpenAI docs, then retry."
  exit 127
}

& codex @args
