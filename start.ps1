# Script para iniciar Reel Downloader en Windows
# Uso: . .\start.ps1
# O: powershell -ExecutionPolicy Bypass -File start.ps1

Write-Host "🎬 Iniciando Reel Downloader..." -ForegroundColor Cyan
Write-Host ""

# Verificar que yt-dlp esté instalado
Write-Host "🔍 Verificando yt-dlp..." -ForegroundColor Yellow
try {
    $version = yt-dlp --version 2>$null
    Write-Host "✅ yt-dlp instalado: $version" -ForegroundColor Green
} catch {
    Write-Host "❌ yt-dlp no encontrado. Instálalo primero:" -ForegroundColor Red
    Write-Host "   pip install yt-dlp" -ForegroundColor Yellow
    Write-Host "   O lee: INSTALL_DEPENDENCIES.md" -ForegroundColor Yellow
    exit 1
}

Write-Host ""

# Verificar Node.js
Write-Host "🔍 Verificando Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js instalado: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js no encontrado" -ForegroundColor Red
    Write-Host "   Descarga de https://nodejs.org" -ForegroundColor Yellow
    exit 1
}

Write-Host ""
Write-Host "📦 Instalando dependencias..." -ForegroundColor Yellow

# Instalar backend
if (!(Test-Path "backend/node_modules")) {
    Write-Host "  → Backend..." -ForegroundColor Cyan
    Push-Location backend
    npm install --quiet
    Pop-Location
    Write-Host "  ✅ Backend instalado" -ForegroundColor Green
} else {
    Write-Host "  ✅ Backend ya instalado" -ForegroundColor Green
}

# Instalar frontend
if (!(Test-Path "frontend/node_modules")) {
    Write-Host "  → Frontend..." -ForegroundColor Cyan
    Push-Location frontend
    npm install --quiet
    Pop-Location
    Write-Host "  ✅ Frontend instalado" -ForegroundColor Green
} else {
    Write-Host "  ✅ Frontend ya instalado" -ForegroundColor Green
}

Write-Host ""
Write-Host "🚀 Iniciando servidores..." -ForegroundColor Green
Write-Host ""
Write-Host "   Backend en: http://localhost:3000" -ForegroundColor Cyan
Write-Host "   Frontend en: http://localhost:5173" -ForegroundColor Cyan
Write-Host ""
Write-Host "   Cerrando este script NO cerrará los servidores." -ForegroundColor Yellow
Write-Host "   Usa Ctrl+C en cada terminal para detener." -ForegroundColor Yellow
Write-Host ""

# Abrir backend en nueva terminal
Write-Host "📁 Abriendo Backend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot/backend'; npm run dev"

# Esperar un momento
Start-Sleep -Seconds 2

# Abrir frontend en nueva terminal
Write-Host "📁 Abriendo Frontend..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot/frontend'; npm run dev"

Write-Host ""
Write-Host "✅ ¡Aplicación iniciada!" -ForegroundColor Green
Write-Host "   Se abrirán dos ventanas nuevas de PowerShell." -ForegroundColor Cyan
Write-Host "   Backend: Cuando veas '🚀 Backend corriendo...'" -ForegroundColor Cyan
Write-Host "   Frontend: Cuando veas '➜  Local:   http://localhost:5173'" -ForegroundColor Cyan
Write-Host ""
Write-Host "📱 Abre tu navegador en: http://localhost:5173" -ForegroundColor Green
