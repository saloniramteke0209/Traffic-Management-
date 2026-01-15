@echo off
echo Git Diagnostic and Fix for Smart Traffic Management System
echo ====================================================

echo Step 1: Checking Git status...
git status
echo.

echo Step 2: Checking remote configuration...
git remote -v
echo.

echo Step 3: Checking all branches...
echo Local branches:
git branch
echo.
echo Remote branches:
git branch -r
echo.

echo Step 4: Checking repository heads...
git ls-remote --heads origin
echo.

echo Step 5: Trying different push methods...
echo.

echo Method 1: Push to main (current approach)...
git push origin main
echo.

echo Method 2: If main failed, try master...
git push origin master
echo.

echo Method 3: Force push if needed...
git push origin main --force
echo.

echo Method 4: Try with full refspec...
git push origin HEAD:main
echo.

echo ====================================================
echo Diagnostic complete!
echo ====================================================
echo.
echo If none of the above worked, check:
echo 1. GitHub repository URL is correct
echo 2. You have authentication set up
echo 3. Repository exists and is accessible
echo.
echo Repository: https://github.com/saloniramteke0209/Traffic-System
echo.
pause
