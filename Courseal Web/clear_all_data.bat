@echo off
echo 🗑️  Courseal Web - Clear All Data
echo ================================
echo.
echo ⚠️  WARNING: This will delete ALL user accounts and data!
echo 🚨 This action is IRREVERSIBLE!
echo.
pause

echo.
echo 📚 Clearing database...
cd /d "%~dp0backend"

echo Running Laravel Artisan command...
php artisan data:clear-all --force

echo.
echo ✅ Database cleanup completed!
echo.
echo 📱 Clearing frontend data...
cd /d "%~dp0frontend"

echo Clearing localStorage and sessionStorage...
echo You can also use the debug panel in the browser to clear frontend data.

echo.
echo 🎉 All data has been cleared!
echo ✨ You can now start fresh.
echo.
pause



