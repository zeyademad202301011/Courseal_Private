# Courseal Learning Platform Server Starter
Write-Host "🎓 Courseal Learning Platform Server Starter" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

Write-Host ""
Write-Host "🧹 CLEAR BROWSER CACHE" -ForegroundColor Yellow
Write-Host "================================================" -ForegroundColor Yellow
Write-Host "1. Press Ctrl+Shift+R (Hard refresh)"
Write-Host "2. Or open Developer Tools (F12) → Network tab → Check 'Disable cache'"
Write-Host "3. Or manually clear cache in browser settings"
Write-Host ""
Read-Host "Press Enter after clearing cache"

Write-Host ""
Write-Host "🚀 STARTING BACKEND SERVER" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

# Start backend server
Set-Location backend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "php artisan serve --port=8002"
Write-Host "✅ Backend server starting on http://localhost:8002" -ForegroundColor Green

Write-Host ""
Write-Host "⏳ Waiting for backend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

Write-Host ""
Write-Host "🚀 STARTING FRONTEND SERVER" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green

# Start frontend server
Set-Location ..\frontend
Start-Process powershell -ArgumentList "-NoExit", "-Command", "npm run dev"
Write-Host "✅ Frontend server starting on http://localhost:3000" -ForegroundColor Green

Write-Host ""
Write-Host "⏳ Waiting for frontend to start..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "✅ SERVERS STARTED SUCCESSFULLY!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Cyan
Write-Host "🌐 Frontend: http://localhost:3000" -ForegroundColor White
Write-Host "🔧 Backend API: http://localhost:8002/api" -ForegroundColor White
Write-Host "📚 Backend: http://localhost:8002" -ForegroundColor White

Write-Host ""
Write-Host "🌐 Opening browser..." -ForegroundColor Blue
Start-Process "http://localhost:3000"

Write-Host ""
Write-Host "Press any key to exit..." -ForegroundColor Gray
Read-Host



