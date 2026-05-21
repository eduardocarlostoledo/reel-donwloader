#!/bin/bash

# Script para iniciar Reel Downloader en Mac/Linux
# Uso: bash start.sh

echo "🎬 Iniciando Reel Downloader..."
echo ""

# Verificar que yt-dlp esté instalado
echo "🔍 Verificando yt-dlp..."
if ! command -v yt-dlp &> /dev/null; then
    echo "❌ yt-dlp no encontrado. Instálalo primero:"
    echo "   brew install yt-dlp  (Mac)"
    echo "   sudo apt install yt-dlp  (Linux)"
    echo "   O lee: INSTALL_DEPENDENCIES.md"
    exit 1
fi

VERSION=$(yt-dlp --version)
echo "✅ yt-dlp instalado: $VERSION"

echo ""

# Verificar Node.js
echo "🔍 Verificando Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no encontrado"
    echo "   Descarga de https://nodejs.org"
    exit 1
fi

NODE_VERSION=$(node --version)
echo "✅ Node.js instalado: $NODE_VERSION"

echo ""
echo "📦 Instalando dependencias..."

# Instalar backend
if [ ! -d "backend/node_modules" ]; then
    echo "  → Backend..."
    cd backend
    npm install --quiet
    cd ..
    echo "  ✅ Backend instalado"
else
    echo "  ✅ Backend ya instalado"
fi

# Instalar frontend
if [ ! -d "frontend/node_modules" ]; then
    echo "  → Frontend..."
    cd frontend
    npm install --quiet
    cd ..
    echo "  ✅ Frontend instalado"
else
    echo "  ✅ Frontend ya instalado"
fi

echo ""
echo "🚀 Iniciando servidores..."
echo ""
echo "   Backend en: http://localhost:3000"
echo "   Frontend en: http://localhost:5173"
echo ""
echo "   Presiona Ctrl+C en cada terminal para detener"
echo ""

# Abrir backend y frontend en tmux (si está disponible) o separado
if command -v tmux &> /dev/null; then
    tmux new-session -d -s reel-backend -c "$(pwd)/backend" "npm run dev"
    sleep 2
    tmux new-window -t reel-backend -n frontend -c "$(pwd)/frontend" "npm run dev"
    tmux attach-session -t reel-backend
else
    # Si no está tmux, abre en dos terminales
    cd backend
    npm run dev &
    BACKEND_PID=$!
    cd ../frontend
    npm run dev &
    FRONTEND_PID=$!
    
    echo "✅ ¡Aplicación iniciada!"
    echo "   Backend PID: $BACKEND_PID"
    echo "   Frontend PID: $FRONTEND_PID"
    echo ""
    echo "📱 Abre tu navegador en: http://localhost:5173"
    echo ""
    echo "Para detener: Ctrl+C"
    
    wait
fi
