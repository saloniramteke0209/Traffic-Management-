@echo off
echo Network and Authentication Fix for Smart Traffic Management System
echo =============================================================

echo Step 1: Testing internet connection...
echo Pinging GitHub...
ping -n 4 github.com
echo.

echo Step 2: Testing HTTPS connection...
echo Checking GitHub accessibility...
curl -I -s https://github.com
echo.

echo Step 3: Configuring Git credentials...
git config --global credential.helper store
git config --global user.email "saloniramteke0209@gmail.com"
git config --global user.name "saloniramteke0209"
echo Git credentials configured!

echo Step 4: Trying different push methods...
echo.

echo Method 1: Standard HTTPS push...
git push origin main
echo.

echo Method 2: Push with verbose output...
git push -v origin main
echo.

echo Method 3: Push with timeout settings...
git -c http.lowSpeedLimit=1000 -c http.lowSpeedTime=300 push origin main
echo.

echo Method 4: Try SSH instead of HTTPS...
git remote remove origin
git remote add origin git@github.com:saloniramteke0209/Traffic-System.git
git push origin main
echo.

echo Method 5: Back to HTTPS with full URL...
git remote remove origin
git remote add origin https://github.com/saloniramteke0209/Traffic-System.git
git push origin main
echo.

echo =============================================================
echo Network and Authentication Fix Complete!
echo =============================================================
echo.
echo If all methods failed:
echo 1. Check your internet connection
echo 2. Verify GitHub is accessible in browser
echo 3. Try using GitHub Desktop instead
echo 4. Upload files manually through GitHub web interface
echo.
echo Manual upload option:
echo https://github.com/saloniramteke0209/Traffic-System
echo.
pause
