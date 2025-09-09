@echo off
echo 🎓 Courseal Learning Platform Server Starter
echo ================================================

echo.
echo 🧹 CLEAR BROWSER CACHE
echo ================================================
echo 1. Press Ctrl+Shift+R (Hard refresh)
echo 2. Or open Developer Tools (F12) → Network tab → Check 'Disable cache'
echo 3. Or manually clear cache in browser settings
echo.
pause

echo.
echo 🚀 STARTING BACKEND SERVER
echo ================================================
cd backend
start "Backend Server" cmd /k "php artisan serve --port=8002"
echo ✅ Backend server starting on http://localhost:8002

echo.
echo ⏳ Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo.
echo 🚀 STARTING FRONTEND SERVER
echo ================================================
cd ..\frontend
start "Frontend Server" cmd /k "npm run dev"
echo ✅ Frontend server starting on http://localhost:3000

echo.
echo ⏳ Waiting for frontend to start...
timeout /t 5 /nobreak > nul

echo.
echo ================================================
echo ✅ SERVERS STARTED SUCCESSFULLY!
echo ================================================
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:8002/api
echo 📚 Backend: http://localhost:8002
echo.
echo 🌐 Opening browser...
start http://localhost:3000

echo.
echo Press any key to exit...
pause > nul