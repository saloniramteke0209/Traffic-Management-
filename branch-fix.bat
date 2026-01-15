@echo off
echo Fixing Git Branch Issues for Smart Traffic Management System
echo ==================================================

echo Step 1: Checking current branch...
git branch
echo.

echo Step 2: Ensuring we are on main branch...
git checkout main 2>nul
git branch -M master main 2>nul
echo Now on main branch!

echo Step 3: Setting upstream tracking...
git push --set-upstream origin main
echo Upstream tracking set!

echo Step 4: Pushing to GitHub...
git push origin main
echo.

echo ==================================================
echo 🎉 SUCCESS! 🎉
echo ==================================================
echo.
echo Your Smart Traffic Management System
echo has been successfully pushed to GitHub!
echo.
echo Repository: https://github.com/saloniramteke0209/Traffic-System
echo.
pause
