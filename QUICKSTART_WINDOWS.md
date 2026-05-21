# 🚀 Quick Start - Windows

## 1️⃣ Instalar Herramientas Requeridas

### A. Instalar yt-dlp

Abre PowerShell como administrador:

```powershell
# Opción 1: Con pip (recomendado si tienes Python)
pip install yt-dlp

# Opción 2: Con winget
winget install yt-dlp.yt-dlp

# Verificar
yt-dlp --version
```

### B. Instalar FFmpeg (recomendado)

```powershell
# Con winget
winget install ffmpeg

# O descarga de https://ffmpeg.org/download.html
```

## 2️⃣ Instalar Dependencias del Proyecto

Abre PowerShell en la carpeta del proyecto:

```powershell
# Backend
cd backend
npm install

# Frontend (en otra terminal)
cd frontend
npm install
```

## 3️⃣ Ejecutar Localmente

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
cd frontend
npm run dev
```

## ✅ Verificar que funciona

Abre tu navegador en: http://localhost:5173

---

## 🎯 Cuando todo esté listo

1. Pega una URL de Instagram o Facebook
2. Presiona "Descargar"
3. Espera a que se procese
4. Presiona "Descargar MP4"

---

## ❌ Si algo falla

**Error: "yt-dlp no está instalado"**
```powershell
pip install --upgrade yt-dlp
```

**Error: CORS**
- Verifica que backend corra en http://localhost:3000
- Verifica que frontend corra en http://localhost:5173

**Error: "port already in use"**
```powershell
# Cambia el puerto en backend/.env
PORT=3001
```

---

¡Disfruta descargando tus reels! 🎬
