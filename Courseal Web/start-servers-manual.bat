@echo off
echo ========================================
echo Courseal Web - Manual Server Starter
echo ========================================
echo.

echo Checking prerequisites...
echo.

REM Check if PHP is available
php --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ PHP not found! Please install PHP and add it to your PATH.
    pause
    exit /b 1
)
echo ✅ PHP found

REM Check if Node.js is available
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js not found! Please install Node.js and add it to your PATH.
    pause
    exit /b 1
)
echo ✅ Node.js found

REM Check if npm is available
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm not found! Please install npm and add it to your PATH.
    pause
    exit /b 1
)
echo ✅ npm found

echo.
echo Starting servers...
echo.

REM Start Backend Server
echo Starting Laravel Backend Server (Port 8002)...
echo.
cd backend
start "Courseal Backend" cmd /k "php artisan serve --port=8002"
cd ..

echo.
echo Backend server starting... Please wait 5 seconds.
timeout /t 5 /nobreak >nul

REM Start Frontend Server
echo Starting React Frontend Server (Port 3000)...
echo.
cd frontend
start "Courseal Frontend" cmd /k "npm run dev"
cd ..

echo.
echo ========================================
echo ✅ Both servers are starting!
echo ========================================
echo.
echo Backend: http://localhost:8002
echo Frontend: http://localhost:3000
echo.
echo The servers will open in separate command windows.
echo Close those windows to stop the servers.
echo.
pause
