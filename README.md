# 🎬 Reel Downloader - Fullstack Local

Aplicación simple y profesional para descargar videos de Instagram y Facebook localmente. 

## ✨ Características

- ✅ Interfaz minimalista y moderna
- ✅ Descarga rápida con yt-dlp
- ✅ Soporte para Instagram Reels y Facebook Videos
- ✅ Uso 100% local (sin APIs externas)
- ✅ Limpieza automática de archivos
- ✅ Manejo robusto de errores
- ✅ Rate limiting y seguridad básica
- ✅ Compatible con Windows, macOS y Linux

---

## 🛠 Requisitos Previos

### Sistema
- **Node.js** 16+ (descargar de [nodejs.org](https://nodejs.org))
- **npm** o **yarn** (incluido con Node.js)

### Herramientas de Sistema
Necesitas instalar estas herramientas en tu sistema operativo:

#### **1. yt-dlp** (obligatorio)

**Windows:**
```powershell
# Opción 1: Con winget
winget install yt-dlp.yt-dlp

# Opción 2: Con pip
pip install yt-dlp

# Opción 3: Descarga manual
# https://github.com/yt-dlp/yt-dlp/releases
# Descarga el .exe y agrega a tu PATH
```

**macOS:**
```bash
# Con Homebrew
brew install yt-dlp

# O con pip
pip install yt-dlp
```

**Linux (Ubuntu/Debian):**
```bash
# Con apt
sudo apt install yt-dlp

# O con pip
pip install yt-dlp
```

Verificar instalación:
```bash
yt-dlp --version
```

#### **2. FFmpeg** (opcional pero recomendado)

**Windows:**
```powershell
# Con winget
winget install ffmpeg

# O con chocolatey
choco install ffmpeg
```

**macOS:**
```bash
brew install ffmpeg
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt install ffmpeg
```

Verificar instalación:
```bash
ffmpeg -version
```

---

## 📦 Estructura del Proyecto

```
reel-downloader/
├── backend/
│   ├── src/
│   │   ├── server.js              # Servidor Express principal
│   │   ├── controllers/
│   │   │   └── downloadController.js
│   │   ├── routes/
│   │   │   └── download.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js
│   │   └── utils/
│   │       ├── validation.js      # Validación de URLs
│   │       ├── downloader.js      # Interfaz con yt-dlp
│   │       ├── cleanup.js         # Limpieza automática
│   │       └── errors.js          # Clases de error personalizadas
│   ├── downloads/                 # Archivos descargados (temporal)
│   ├── package.json
│   ├── .env
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── DownloadContainer.jsx
    │   │   ├── InputForm.jsx
    │   │   ├── LoadingSpinner.jsx
    │   │   ├── ErrorMessage.jsx
    │   │   └── ResultCard.jsx
    │   ├── services/
    │   │   └── api.js             # Cliente API
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── public/
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── index.html
    ├── .env
    └── .gitignore
```

---

## 🚀 Instalación Rápida

### 1️⃣ Backend

```bash
cd backend
npm install
```

Verificar que el .env esté configurado (ya viene pre-configurado):
```bash
cat .env
```

Debe mostrar:
```
PORT=3000
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
```

### 2️⃣ Frontend

```bash
cd frontend
npm install
```

Verificar que el .env esté configurado (ya viene pre-configurado):
```bash
cat .env
```

Debe mostrar:
```
VITE_API_URL=http://localhost:3000
```

---

## 🏃 Ejecución

### Opción 1: Dos Terminales (Recomendado para desarrollo)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

Deberías ver:
```
🚀 Backend corriendo en http://localhost:3000
📹 Frontend esperado en http://localhost:5173
🧹 Limpieza automática activada (cada 30 minutos)
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

Deberías ver:
```
  VITE v5.0.8  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

Abre http://localhost:5173 en tu navegador.

### Opción 2: Una sola Terminal (PowerShell en Windows)

```powershell
# En la carpeta raíz
Start-Process powershell -ArgumentList "-NoExit -Command cd backend; npm run dev"
Start-Process powershell -ArgumentList "-NoExit -Command cd frontend; npm run dev"
```

---

## 📝 Uso

1. **Abre** http://localhost:5173 en tu navegador
2. **Pega** una URL de Instagram o Facebook
3. **Presiona** "Descargar"
4. **Espera** a que se descargue (puede tomar 10-30 segundos)
5. **Presiona** "Descargar MP4" para guardar localmente

### URLs Soportadas

✅ **Instagram Reels:**
- `https://www.instagram.com/p/ABC123DEF/`
- `https://www.instagram.com/reel/ABC123DEF/`

✅ **Facebook Videos:**
- `https://www.facebook.com/video.php?v=123456789`
- `https://fb.watch/123abc/`

❌ **NO Soportadas:**
- Videos privados
- Historias (Stories)
- Contenido restringido

---

## ⚙️ Configuración

### Backend .env

```env
PORT=3000                              # Puerto del servidor Express
FRONTEND_URL=http://localhost:5173     # URL del frontend para CORS
NODE_ENV=development                   # production o development
```

### Frontend .env

```env
VITE_API_URL=http://localhost:3000     # URL del backend API
```

---

## 📋 API Reference

### POST /api/download

Inicia la descarga de un video.

**Request:**
```json
{
  "url": "https://www.instagram.com/reel/ABC123DEF/"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Video descargado exitosamente",
  "filename": "reel_1234567890_abc123.mp4",
  "downloadUrl": "/downloads/reel_1234567890_abc123.mp4"
}
```

**Response (Error - 400/500):**
```json
{
  "success": false,
  "error": "Descripción del error"
}
```

### GET /downloads/:filename

Descarga el archivo MP4.

**Ejemplo:**
```
GET /downloads/reel_1234567890_abc123.mp4
```

### GET /health

Health check del servidor.

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:45.123Z"
}
```

---

## 🧹 Limpieza Automática

Los archivos descargados se eliminan automáticamente después de **2 horas**.

Para limpiar manualmente:
```bash
cd backend
npm run clean
```

---

## 🐛 Solución de Problemas

### ❌ Error: "yt-dlp no está instalado"

Solución:
```bash
# Windows
pip install yt-dlp

# macOS / Linux
brew install yt-dlp  # macOS
sudo apt install yt-dlp  # Linux
```

Verificar:
```bash
yt-dlp --version
```

### ❌ Error: "CORS error"

Asegúrate de que:
1. Backend corra en `http://localhost:3000`
2. Frontend corra en `http://localhost:5173`
3. El `.env` del backend tenga `FRONTEND_URL=http://localhost:5173`

### ❌ Error: "Video privado o no accesible"

- El video es privado y no se puede acceder
- La URL está compartida con restricciones
- El video fue eliminado

### ❌ Error: "Timeout"

- La conexión es lenta
- El video es muy pesado
- yt-dlp necesita actualizar

Actualizar yt-dlp:
```bash
pip install --upgrade yt-dlp
```

### ❌ Error: "URL inválida"

Verifica que:
- Sea una URL completa (con `https://`)
- Sea de Instagram o Facebook
- No tenga espacios extras

---

## 🔒 Seguridad

- ✅ Validación de URLs
- ✅ Rate limiting (30 requests por 15 minutos)
- ✅ Helmet.js para headers de seguridad
- ✅ CORS configurado
- ✅ Input sanitization
- ✅ Filenames seguros
- ✅ Limpieza automática de archivos

---

## 📦 Build para Producción

### Backend

```bash
cd backend
npm run start
```

### Frontend

```bash
cd frontend
npm run build

# Los archivos compilados estarán en frontend/dist/
```

---

## 💾 Dependencias

### Backend
- **express** - Framework web
- **helmet** - Seguridad HTTP
- **express-rate-limit** - Rate limiting
- **cors** - Soporte CORS
- **dotenv** - Variables de entorno
- **nodemon** (dev) - Auto-reload

### Frontend
- **react** - UI library
- **react-dom** - React rendering
- **vite** - Build tool
- **tailwindcss** - Utility CSS
- **postcss** - CSS processor
- **autoprefixer** - CSS vendor prefixes

### Sistema
- **yt-dlp** - Descarga de videos
- **ffmpeg** - Procesamiento de media (opcional)
- **Node.js 16+**

---

## 📝 Notas Importantes

⚠️ **Uso Legal:**
- Descarga solo contenido que tengas permiso
- Respeta los términos de servicio de Instagram y Facebook
- No redistribuyas contenido con derechos de autor

⚠️ **Limitaciones:**
- Solo funciona localmente
- No persiste bases de datos
- Los archivos se limpian automáticamente
- Rate limit de 30 requests por 15 minutos

---

## 🤝 Contribuciones

Para mejorar el proyecto:

1. Fork el repositorio
2. Crea una rama (`git checkout -b feature/mejora`)
3. Commit tus cambios (`git commit -am 'Agrega mejora'`)
4. Push a la rama (`git push origin feature/mejora`)
5. Abre un Pull Request

---

## 📄 Licencia

MIT License - Libre para uso personal y comercial.

---

## 🙋 Soporte

¿Problemas?

1. Verifica los logs en la terminal
2. Consulta la sección "Solución de Problemas"
3. Actualiza las herramientas del sistema
4. Abre un issue en GitHub

---

## 🎯 Roadmap Futuro

- [ ] Descargar múltiples videos
- [ ] Soporte para TikTok
- [ ] Conversión de formatos
- [ ] Interfaz web mejorada
- [ ] API de terceros para metadatos
- [ ] Historial de descargas

---

**Made with ❤️ para descargar tus reels favoritos**
# reel-donwloader
