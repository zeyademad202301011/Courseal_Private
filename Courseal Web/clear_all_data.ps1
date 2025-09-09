Write-Host "🗑️  Courseal Web - Clear All Data" -ForegroundColor Red
Write-Host "================================" -ForegroundColor Red
Write-Host ""
Write-Host "⚠️  WARNING: This will delete ALL user accounts and data!" -ForegroundColor Yellow
Write-Host "🚨 This action is IRREVERSIBLE!" -ForegroundColor Red
Write-Host ""

$confirmation = Read-Host "Are you sure you want to continue? (yes/no)"
if ($confirmation -ne "yes") {
    Write-Host "Operation cancelled." -ForegroundColor Green
    exit
}

Write-Host ""
Write-Host "📚 Clearing database..." -ForegroundColor Blue
Set-Location "backend"

Write-Host "Running Laravel Artisan command..." -ForegroundColor Blue
php artisan data:clear-all --force

Write-Host ""
Write-Host "✅ Database cleanup completed!" -ForegroundColor Green
Write-Host ""
Write-Host "📱 Frontend data will be cleared when you reload the page." -ForegroundColor Blue
Write-Host "You can also use the debug panel in the browser to clear frontend data." -ForegroundColor Blue

Write-Host ""
Write-Host "🎉 All data has been cleared!" -ForegroundColor Green
Write-Host "✨ You can now start fresh." -ForegroundColor Green
Write-Host ""

Read-Host "Press Enter to continue"



