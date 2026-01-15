# Git Installation Script for Windows
Write-Host "Installing Git for Smart Traffic Management System..." -ForegroundColor Green

# Check if running as administrator
if (-NOT ([Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsBuiltInRole]::Administrator).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    Write-Host "Please run this script as Administrator!" -ForegroundColor Red
    Write-Host "Right-click the file and select 'Run as Administrator'" -ForegroundColor Yellow
    Read-Host "Press any key to exit..."
    exit
}

Write-Host "Downloading Git..." -ForegroundColor Blue

# Download Git
$gitUrl = "https://github.com/git-for-windows/git/releases/download/v2.52.0.windows.1/Git-2.52.0-64-bit.exe"
$installerPath = "$env:TEMP\git-installer.exe"

try {
    Invoke-WebRequest -Uri $gitUrl -OutFile $installerPath
    Write-Host "Download completed!" -ForegroundColor Green
} catch {
    Write-Host "Failed to download Git. Please check internet connection." -ForegroundColor Red
    exit 1
}

Write-Host "Installing Git..." -ForegroundColor Blue

# Install Git silently
try {
    Start-Process -FilePath $installerPath -ArgumentList "/VERYSILENT", "/NORESTART" -Wait
    Write-Host "Installation completed!" -ForegroundColor Green
} catch {
    Write-Host "Installation failed. Please try manual installation." -ForegroundColor Red
    exit 1
}

# Add Git to PATH
$gitPath = "${env:ProgramFiles}\Git\cmd"
if ($env:PATH -notlike "*$gitPath*") {
    [Environment]::SetEnvironmentVariable("PATH", "$env:PATH;$gitPath", "User")
    Write-Host "Git added to PATH!" -ForegroundColor Green
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Git Installation Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Restart your computer" -ForegroundColor White
Write-Host "2. Open PowerShell/CMD in Project folder" -ForegroundColor White
Write-Host "3. Run these commands:" -ForegroundColor White
Write-Host ""
Write-Host "git init" -ForegroundColor Gray
Write-Host "git add ." -ForegroundColor Gray
Write-Host 'git commit -m "Initial commit: Smart Traffic Management System"' -ForegroundColor Gray
Write-Host "git remote add origin https://github.com/saloniramteke0209/Traffic-System.git" -ForegroundColor Gray
Write-Host "git push -u origin main" -ForegroundColor Gray
Write-Host ""
Write-Host "Your project will be uploaded to:" -ForegroundColor Cyan
Write-Host "https://github.com/saloniramteke0209/Traffic-System" -ForegroundColor White
Write-Host ""
Read-Host "Press any key to exit..."
