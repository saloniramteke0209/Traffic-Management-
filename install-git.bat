@echo off
echo Installing Git for Windows...
echo.
echo This will download and install Git automatically
echo.

REM Check if running as administrator
net session >nul 2>&1
if %errorLevel% == 0 (
    echo Running as administrator - Good!
) else (
    echo Please run this script as administrator
    echo Right-click the file and select "Run as administrator"
    pause
    exit /b
)

REM Download Git
echo Downloading Git...
powershell -Command "Invoke-WebRequest -Uri 'https://github.com/git-for-windows/git/releases/download/v2.52.0.windows.1/Git-2.52.0-64-bit.exe' -OutFile 'git-installer.exe'"

REM Install Git silently
echo Installing Git...
git-installer.exe /VERYSILENT /NORESTART

REM Add Git to PATH
echo Adding Git to system PATH...
setx PATH "%PATH%;C:\Program Files\Git\cmd" /M

echo.
echo Git installation completed!
echo Please restart your computer and run the push commands
echo.
pause
