@echo off
echo Fixing Git Line Ending Warnings...
echo.

echo Step 1: Configuring Git for Windows...
git config --global core.autocrlf true
git config --global core.eol crlf

echo Step 2: Removing node_modules from Git tracking...
git rm --cached -r frontend/node_modules/ 2>nul

echo Step 3: Adding updated files...
git add .
git add .gitattributes
git add .gitignore

echo Step 4: Committing changes...
git commit -m "fix: Configure line endings and add .gitignore

echo Step 5: Pushing to GitHub...
git push

echo.
echo ========================================
echo Git warnings fixed!
echo ========================================
echo.
echo Your Smart Traffic Management System
echo is now properly configured for Git!
echo.
pause
