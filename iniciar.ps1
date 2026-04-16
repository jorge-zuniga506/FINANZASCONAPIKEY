Write-Host ""
Write-Host "============================================" -ForegroundColor Cyan
Write-Host "   INICIANDO DASHBOARD FINANCIERO + IA" -ForegroundColor Cyan
Write-Host "============================================" -ForegroundColor Cyan
Write-Host ""

# Verificar que exista .env en backend
$envPath = ".\backend\.env"
if (-Not (Test-Path $envPath)) {
    Write-Host "❌ ERROR: No existe backend\.env" -ForegroundColor Red
    Write-Host "Crea el archivo con:" -ForegroundColor Yellow
    Write-Host "GROQ_API_KEY=gsk_TU_API_KEY_AQUI" -ForegroundColor Yellow
    exit
}

Write-Host "✅ Archivo .env encontrado" -ForegroundColor Green
Write-Host ""

# Iniciar Backend en background
Write-Host "🚀 Iniciando Backend en puerto 3007..." -ForegroundColor Yellow
Start-Job -Name "Backend" -ScriptBlock {
    cd .\backend
    npm start
}

# Esperar
Start-Sleep -Seconds 3

# Iniciar Frontend en background
Write-Host "🚀 Iniciando Frontend en puerto 5173..." -ForegroundColor Yellow
Start-Job -Name "Frontend" -ScriptBlock {
    cd .\frontend
    npm run dev
}

Write-Host ""
Write-Host "============================================" -ForegroundColor Green
Write-Host " ✅ Ambos servidores iniciado!" -ForegroundColor Green
Write-Host "============================================" -ForegroundColor Green
Write-Host ""
Write-Host "  Backend:  http://localhost:3007" -ForegroundColor Cyan
Write-Host "  Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "Procesos en ejecución:" -ForegroundColor Yellow
Get-Job

Write-Host ""
Write-Host "Para detener, usa: Stop-Job -Name Backend,Frontend" -ForegroundColor Gray
