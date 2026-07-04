# Windows Portable Setup

Use PowerShell 7 or newer when possible.

## Check Tools

```powershell
pwsh ./scripts/bootstrap.ps1 -Check
```

Required tools:

- Git
- Node.js
- npm
- Codex CLI

Recommended tools:

- ripgrep
- uv
- GitHub CLI

## Validate

```powershell
node scripts/doctor.mjs --ci
node scripts/smoke.mjs
```

## Launch Portable Codex

```powershell
pwsh ./scripts/codex-portable.ps1
```

Pass normal Codex arguments after the script name:

```powershell
pwsh ./scripts/codex-portable.ps1 --help
```

## Manual Equivalent

```powershell
$env:CODEX_HOME = (Join-Path (Get-Location) ".codex-home")
New-Item -ItemType Directory -Force $env:CODEX_HOME | Out-Null
codex
```
