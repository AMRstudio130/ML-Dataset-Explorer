# Prepare submission ZIP excluding node_modules and .venv
$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
$dest = Join-Path $env:TEMP "ml-submission"
if (Test-Path $dest) { Remove-Item $dest -Recurse -Force }
New-Item -ItemType Directory -Path $dest | Out-Null

# Copy frontend excluding node_modules
$srcFrontend = Join-Path $root "frontend"
$dstFrontend = Join-Path $dest "frontend"
robocopy $srcFrontend $dstFrontend /e /XD "node_modules"

# Copy backend excluding .venv
$srcBackend = Join-Path $root "backend"
$dstBackend = Join-Path $dest "backend"
robocopy $srcBackend $dstBackend /e /XD ".venv"

# Copy README and screenshots
Copy-Item -Path (Join-Path $root "README.md") -Destination $dest -Force
if (Test-Path (Join-Path $root "screenshots")) {
    robocopy (Join-Path $root "screenshots") (Join-Path $dest "screenshots") /e
}

# Create ZIP
$zip = Join-Path $root "ML-Dataset-Explorer.zip"
if (Test-Path $zip) { Remove-Item $zip -Force }
Compress-Archive -Path (Join-Path $dest "*") -DestinationPath $zip -Force
Write-Output "Created $zip"
