@echo off
echo Repository Check and Fix for Smart Traffic Management System
echo ========================================================

echo Step 1: Checking current remote configuration...
git remote -v
echo.

echo Step 2: Testing repository access...
echo Checking if repository exists...
curl -s -o nul -w "%%{http_code}" https://github.com/saloniramteke0209/Traffic-System
echo.

echo Step 3: If repository doesn't exist, you need to create it!
echo.
echo Please visit: https://github.com/saloniramteke0209/Traffic-System
echo.
echo If you see "404 Not Found", create the repository:
echo 1. Go to: https://github.com/new
echo 2. Repository name: Traffic-System
echo 3. Description: Smart Traffic Management System
echo 4. Make it Public
echo 5. Click "Create repository"
echo.

echo Step 4: After creating repository, try these commands...
echo.
echo git remote remove origin
echo git remote add origin https://github.com/saloniramteke0209/Traffic-System.git
echo git push origin main
echo.

echo Step 5: Alternative - Try with different URL formats...
echo.

echo Testing alternative URL 1 (without .git):
git remote set-url origin https://github.com/saloniramteke0209/Traffic-System
git push origin main
echo.

echo Testing alternative URL 2 (with .git):
git remote set-url origin https://github.com/saloniramteke0209/Traffic-System.git
git push origin main
echo.

echo ========================================================
echo Repository Check Complete!
echo ========================================================
echo.
echo If all pushes failed:
echo 1. Create the repository on GitHub first
echo 2. Check your GitHub login credentials
echo 3. Verify repository name spelling
echo.
echo Repository should be at: https://github.com/saloniramteke0209/Traffic-System
echo.
pause
