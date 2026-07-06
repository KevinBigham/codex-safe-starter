param(
  [switch]$Check,
  [switch]$Install,
  [switch]$Refresh
)

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $Root

Write-Host "Codex Safe Starter bootstrap"
Write-Host "Root: $Root"
Write-Host "PowerShell: $($PSVersionTable.PSVersion)"

if ($Install) {
  Write-Host "-Install is intentionally not implemented. This bootstrap prints checks and next steps only."
}

function Check-Tool {
  param(
    [string]$Name,
    [string]$Level,
    [string]$Hint
  )
  $cmd = Get-Command $Name -ErrorAction SilentlyContinue
  if ($cmd) {
    Write-Host "ok: $Name -> $($cmd.Source)"
  } else {
    Write-Host "$Level`: $Name missing"
    Write-Host "  next: $Hint"
  }
}

function Backup-Path {
  param([string]$Dest)
  $backup = "$Dest.bak"
  if (Test-Path $backup) {
    $backup = "$Dest.bak.$(Get-Date -Format 'yyyyMMddHHmmss')"
  }
  return $backup
}

Check-Tool git required "Install Git from https://git-scm.com/ or winget."
Check-Tool node required "Install Node.js 20+ from https://nodejs.org/ or winget."
Check-Tool npm required "Install npm with Node.js."
Check-Tool codex required "Install Codex using the official OpenAI docs for your platform."
Check-Tool rg recommended "Install ripgrep with winget or your package manager."
Check-Tool uv recommended "Install uv from https://docs.astral.sh/uv/ if Python tooling is needed."
Check-Tool gh recommended "Install GitHub CLI from https://cli.github.com/ if GitHub push/PR automation is needed."
Check-Tool docker optional "Install Docker only if a future benchmark requires containers."

New-Item -ItemType Directory -Force ".codex-home", ".cache", ".tmp" | Out-Null

if (Test-Path ".codex-home-template") {
  Get-ChildItem ".codex-home-template" -File -Recurse | ForEach-Object {
    $rel = $_.FullName.Substring((Resolve-Path ".codex-home-template").Path.Length).TrimStart([IO.Path]::DirectorySeparatorChar, [IO.Path]::AltDirectorySeparatorChar)
    $dest = Join-Path ".codex-home" $rel
    New-Item -ItemType Directory -Force (Split-Path -Parent $dest) | Out-Null
    if ($Refresh -and (Test-Path $dest) -and ([IO.File]::ReadAllText($_.FullName) -ne [IO.File]::ReadAllText($dest))) {
      $backup = Backup-Path $dest
      Copy-Item $dest $backup
      Copy-Item $_.FullName $dest -Force
      Write-Host "backup: $backup"
      Write-Host "refreshed: $dest"
    } elseif ($Refresh -and !(Test-Path $dest)) {
      Copy-Item $_.FullName $dest -Force
      Write-Host "refreshed: $dest"
    } elseif (!(Test-Path $dest)) {
      Copy-Item $_.FullName $dest
      Write-Host "created: $dest"
    } elseif ([IO.File]::ReadAllText($_.FullName) -ne [IO.File]::ReadAllText($dest)) {
      Write-Host "warning: stale portable home file: $dest"
      Write-Host "  next: run pwsh ./scripts/bootstrap.ps1 -Check -Refresh to refresh template-managed files"
    }
  }
}

Write-Host ""
Write-Host "Next:"
Write-Host "  node scripts/doctor.mjs --ci"
Write-Host "  node scripts/smoke.mjs"
Write-Host "  pwsh ./scripts/codex-portable.ps1"
