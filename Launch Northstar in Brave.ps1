$ErrorActionPreference = "Stop"

$braveCandidates = @(
  (Join-Path $env:ProgramFiles "BraveSoftware\Brave-Browser\Application\brave.exe"),
  (Join-Path $env:LOCALAPPDATA "BraveSoftware\Brave-Browser\Application\brave.exe")
)
$bravePath = $braveCandidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1

if (-not $bravePath) {
  throw "Brave was not found in the standard Windows installation folders."
}

$profilePath = Join-Path $PSScriptRoot ".northstar-brave-profile"
$arguments = @(
  "--user-data-dir=`"$profilePath`"",
  "--load-extension=`"$PSScriptRoot`"",
  "--no-first-run",
  "--new-window",
  "chrome://newtab"
)

Start-Process -FilePath $bravePath -ArgumentList $arguments -WindowStyle Normal

