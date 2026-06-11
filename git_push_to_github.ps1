<#
git_push_to_github.ps1

Helper script to initialize a git repo (if needed), create a commit,
and push to a GitHub remote you provide.

Usage (PowerShell):
  1) Ensure `git` is installed and configured (name/email), and you are authenticated to GitHub.
     - Recommended: `gh auth login` (GitHub CLI)
  2) From project root, run:
     ./git_push_to_github.ps1

The script will prompt for a remote URL (e.g. https://github.com/username/repo.git)
or you can press Enter to use `origin` if already configured.

Security note: do not embed tokens in scripts. Use `gh auth login` or your local git credential manager.
#>

Set-StrictMode -Version Latest

$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
Write-Host "Project root: $root"

Push-Location $root
try {
    # Verify git is available
    $gitCmd = Get-Command git -ErrorAction SilentlyContinue
    if (-not $gitCmd) {
        Write-Error "git not found. Install Git: https://git-scm.com/downloads"
        exit 1
    }

    # Initialize repository if missing
    if (-not (Test-Path (Join-Path $root '.git'))) {
        Write-Host 'No .git found — initializing repository...'
        git init | Out-Null
        git branch -M main
    }

    # Ensure .gitignore exists
    if (-not (Test-Path (Join-Path $root '.gitignore'))) {
        @(
            '.venv/',
            'node_modules/',
            '*.pyc',
            '__pycache__/',
            '*.db',
            '*.sqlite3',
            '*.zip'
        ) | Out-File -FilePath .gitignore -Encoding utf8
        Write-Host '.gitignore created.'
    }

    # Show what would be staged
    Write-Host 'Previewing files to be staged:'
    git add -n .

    # Stage all and commit if there are changes
    git add .
    $status = git status --porcelain
    if (-not $status) {
        Write-Host 'No changes to commit.'
    } else {
        $msg = Read-Host 'Enter commit message (leave empty for default)'
        if ([string]::IsNullOrWhiteSpace($msg)) { $msg = 'Prepare project for GitHub' }
        git commit -m $msg
    }

    # Configure remote if provided
    $remoteUrl = Read-Host "Enter remote URL (leave empty to keep existing 'origin')"
    if (-not [string]::IsNullOrWhiteSpace($remoteUrl)) {
        if (git remote get-url origin 2>$null) {
            git remote set-url origin $remoteUrl
        } else {
            git remote add origin $remoteUrl
        }
    }

    # Confirm remote
    Write-Host 'Remotes:'
    git remote -v

    # Push
    Write-Host 'Pushing to origin main...'
    git push -u origin main
    Write-Host 'Push completed. Verify the repository on GitHub.'

} finally {
    Pop-Location
}
