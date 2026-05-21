# 🎬 Reel Downloader - Visual Flow

## 📊 Flujo de la Aplicación

```
┌─────────────────────────────────────────────────────────────────────┐
│                         USUARIO (Navegador)                         │
│                    http://localhost:5173                             │
└────────────────────────────────┬────────────────────────────────────┘
                                 │
                    1️⃣ Pega URL de Instagram/Facebook
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │  InputForm Component     │
                    │  - Input de URL          │
                    │  - Botón "Descargar"     │
                    │  - Validación básica     │
                    └────────────┬─────────────┘
                                 │
                    2️⃣ Presiona botón "Descargar"
                                 │
                                 ▼
                    ┌──────────────────────────┐
                    │  api.downloadAPI         │
                    │  - Fetch POST a backend  │
                    │  - Envía { url }         │
                    └────────────┬─────────────┘
                                 │
                    📡 HTTP POST /api/download
                                 │
                                 ▼
        ┌────────────────────────────────────────────────┐
        │          BACKEND (Express Server)              │
        │        http://localhost:3000                   │
        └────────────────┬───────────────────────────────┘
                         │
                3️⃣ Request llega a handleDownload()
                         │
                         ▼
        ┌────────────────────────────────────────────┐
        │  validation.validateUrl(url)               │
        │  - Verifica que sea Instagram o Facebook   │
        │  - Valida URL correctamente                │
        │  - Sanitiza input                          │
        └────────────────┬─────────────────────────┘
                         │
        ❌ Si URL inválida ──────────────┐
                         │               │
                         ▼               │
        ┅┅┅ Retorna error 400 ┅┅┅────────┼─────┐
                                         │     │
        ✅ Si URL válida                 │     │
                         │               │     │
                         ▼               │     │
        ┌────────────────────────────────┐     │
        │ downloader.checkYtDlpInstalled │     │
        │ - Verifica que yt-dlp exista   │     │
        └────────────────┬───────────────┘     │
                         │                     │
        ❌ Si no existe ───────┐               │
                         │     │               │
        ✅ Si existe     │     │               │
                         ▼     ▼               │
        ┌─────────────────────────────────┐   │
        │ validation.generateFilename()   │   │
        │ - Crea: reel_TIMESTAMP_RANDOM.mp4   │
        └────────────────┬────────────────┘   │
                         │                │   │
                         ▼                │   │
        ┌────────────────────────────────┐   │
        │ downloader.downloadVideo()     │   │
        │ - Ejecuta: yt-dlp ...          │   │
        │ - Corre en child_process       │   │
        │ - Descarga a /downloads/       │   │
        │ - Timeout: 5 minutos           │   │
        └────────────────┬────────────────┘   │
                         │                │   │
        ❌ Error ─────────┘                │   │
        ✅ Éxito                          │   │
                         │                │   │
                         ▼                │   │
        ┌────────────────────────────────┐   │
        │  Response JSON:                │   │
        │  {                             │   │
        │    success: true,              │   │
        │    filename: "reel_...",       │   │
        │    downloadUrl: "/downloads/..." │  │
        │  }                             │   │
        └────────────────┬────────────────┘   │
                         │                │   │
                         │◄───────────────┘   │
                         │◄──────────────────┘
                         │
              📡 HTTP Response (JSON)
                         │
                         ▼
        ┌────────────────────────────────────────┐
        │  Frontend recibe respuesta             │
        │  - result.filename                     │
        │  - result.downloadUrl                  │
        └────────────────┬───────────────────────┘
                         │
                4️⃣ Mostrar ResultCard component
                         │
                         ▼
        ┌────────────────────────────────────┐
        │  ResultCard Component              │
        │  ✅ Video descargado exitosamente  │
        │  - Nombre del archivo              │
        │  - Botón "⬇️ Descargar MP4"         │
        │  - Botón "➕ Descargar otro"        │
        └────────────────┬────────────────────┘
                         │
                5️⃣ Usuario presiona "Descargar MP4"
                         │
                         ▼
        ┌────────────────────────────────────────────┐
        │  Navegador descarga archivo                │
        │  GET /downloads/reel_1234567890_abc123.mp4 │
        │  Archivo guardado en Descargas/            │
        └────────────────────────────────────────────┘
                         │
                         ▼
        🎬 ¡Video descargado localmente!
```

---

## 🏗️ Estructura de Carpetas

```
┌─ reel-downloader/
│  │
│  ├─ backend/
│  │  ├─ src/
│  │  │  ├─ server.js ........................ 🎯 Servidor principal
│  │  │  ├─ controllers/
│  │  │  │  └─ downloadController.js ........ 🎮 Lógica de descarga
│  │  │  ├─ routes/
│  │  │  │  └─ download.js .................. 🛣️  Endpoints API
│  │  │  ├─ middleware/
│  │  │  │  └─ errorHandler.js ............. ⚠️  Manejo de errores
│  │  │  └─ utils/
│  │  │     ├─ validation.js ............... ✅ Validación URLs
│  │  │     ├─ downloader.js ............... 📥 Interface yt-dlp
│  │  │     ├─ cleanup.js .................. 🧹 Limpieza automática
│  │  │     └─ errors.js ................... 🚨 Clases error
│  │  ├─ downloads/ ........................ 📁 Archivos descargados
│  │  ├─ package.json
│  │  ├─ .env
│  │  └─ node_modules/ ..................... 📦 Dependencias
│  │
│  ├─ frontend/
│  │  ├─ src/
│  │  │  ├─ components/
│  │  │  │  ├─ DownloadContainer.jsx ....... 🎪 Main component
│  │  │  │  ├─ InputForm.jsx ............... 📝 Formulario
│  │  │  │  ├─ LoadingSpinner.jsx ......... ⏳ Loading
│  │  │  │  ├─ ErrorMessage.jsx ........... ❌ Errores
│  │  │  │  └─ ResultCard.jsx ............. ✅ Resultado
│  │  │  ├─ services/
│  │  │  │  └─ api.js ..................... 🔌 Cliente HTTP
│  │  │  ├─ App.jsx ....................... 🌳 Root component
│  │  │  ├─ main.jsx ...................... 🔌 Entry point
│  │  │  └─ index.css ..................... 🎨 Estilos
│  │  ├─ index.html
│  │  ├─ vite.config.js
│  │  ├─ tailwind.config.js
│  │  ├─ package.json
│  │  ├─ .env
│  │  └─ node_modules/ .................... 📦 Dependencias
│  │
│  ├─ 📄 EMPEZAR_AQUI.md ................... ⭐ Lee primero!
│  ├─ 📄 DOCUMENTACION.md .................. 📚 Índice docs
│  ├─ 📄 README.md ......................... 📖 Guía completa
│  ├─ 📄 QUICKSTART_WINDOWS.md ............ ⚡ Windows rápido
│  ├─ 📄 INSTALL_DEPENDENCIES.md ......... 🔧 Instalar yt-dlp
│  ├─ 📄 EXAMPLES_AND_TESTING.md ......... 🧪 URLs de prueba
│  ├─ 📄 ARCHITECTURE.md .................. 🏗️  Arquitectura
│  ├─ 🔧 start.ps1 ....................... ▶️  Iniciar (Windows)
│  ├─ 🔧 start.sh ........................ ▶️  Iniciar (Mac/Linux)
│  ├─ 🔧 verify-setup.js ................. ✔️  Verificar setup
│  └─ 📋 .gitignore ...................... 🚫 Ignorados
```

---

## 🔄 Ciclo de Vida Completo

```
1️⃣ INICIO
   ├─ Abre http://localhost:5173
   ├─ Frontend se carga (React + Vite)
   ├─ Se monta DownloadContainer
   └─ Muestra InputForm

2️⃣ USUARIO PEGA URL
   ├─ Input recibe URL
   └─ Estado: loading = false

3️⃣ USUARIO PRESIONA DESCARGAR
   ├─ handleSubmit() se ejecuta
   ├─ Estado: loading = true, error = '', result = null
   └─ Muestra LoadingSpinner

4️⃣ BACKEND PROCESA
   ├─ Valida URL
   ├─ Genera filename único
   ├─ Ejecuta yt-dlp
   ├─ Descarga a /downloads/
   └─ Retorna JSON con downloadUrl

5️⃣ FRONTEND RECIBE RESPUESTA
   ├─ Estado: loading = false, result = data
   ├─ ErrorMessage desaparece
   └─ Muestra ResultCard

6️⃣ USUARIO DESCARGA
   ├─ Presiona "Descargar MP4"
   ├─ Navegador descarga desde /downloads/:filename
   └─ Archivo en carpeta Descargas/

7️⃣ USUARIO DESCARGA OTRO
   ├─ Presiona "Descargar otro"
   ├─ Estado reset: result = null
   └─ Vuelve a InputForm

8️⃣ BACKEND LIMPIA
   ├─ Cada 30 minutos
   ├─ Busca archivos > 2 horas
   └─ Los elimina
```

---

## 📡 Comunicación HTTP

### Request: POST /api/download

```http
POST /api/download HTTP/1.1
Host: localhost:3000
Content-Type: application/json
Origin: http://localhost:5173

{
  "url": "https://www.instagram.com/reel/ABC123DEF/"
}
```

### Response: 200 OK

```http
HTTP/1.1 200 OK
Content-Type: application/json
Access-Control-Allow-Origin: http://localhost:5173

{
  "success": true,
  "message": "Video descargado exitosamente",
  "filename": "reel_1705328445123_a1b2c3.mp4",
  "downloadUrl": "/downloads/reel_1705328445123_a1b2c3.mp4"
}
```

### Response: 400 Bad Request

```http
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "success": false,
  "error": "URL no soportada. Solo Instagram y Facebook permitidas."
}
```

---

## 🎯 Componentes React

```
App.jsx
│
└─ DownloadContainer.jsx (state manager)
   │
   ├─ InputForm.jsx
   │  └─ <input> + <button>
   │
   ├─ LoadingSpinner.jsx (mostrado si loading = true)
   │  └─ <animated spinner>
   │
   ├─ ErrorMessage.jsx (mostrado si error)
   │  └─ <error message>
   │
   └─ ResultCard.jsx (mostrado si result)
      ├─ <success message>
      ├─ <file info>
      └─ <download button> + <reset button>
```

---

## ⚙️ Servicios Backend

```
POST /api/download (Express route)
│
└─ handleDownload() (controller)
   │
   ├─ sanitizeInput(url)
   ├─ validateUrl(url)
   ├─ checkYtDlpInstalled()
   ├─ generateFilename()
   │
   └─ downloadVideo(url, filename)
      │
      └─ exec("yt-dlp -f mp4 ...")
         │
         └─ Guarda en /downloads/
            │
            └─ Retorna { success, filename, downloadUrl }
```

---

## 🔐 Seguridad en Capas

```
Navegador
   ├─ Input validation (HTML5)
   └─ CORS check
        │
        ▼
Backend (Express)
   ├─ Rate limiting (30/15min)
   ├─ Helmet.js (headers)
   ├─ CORS check
   ├─ Input sanitization
   ├─ URL validation
   ├─ Filename validation
   │
   ▼
yt-dlp execution
   ├─ Child process (aislado)
   ├─ Timeout (5 min)
   └─ Output path validado
```

---

## 📊 Performance Estimado

```
Acción                      Tiempo
─────────────────────────────────
Input → Upload              < 100ms
Backend validation          ~ 50ms
yt-dlp descarga             10-30s (depende del video)
Total request-response      ~ 50ms
Frontend render             < 100ms
File download               Depende del tamaño
─────────────────────────────────
TOTAL (usuario)             10-35s
```

---

## 🧹 Limpieza Automática

```
Backend iniciado
   │
   └─ setInterval cada 30 minutos
      │
      └─ cleanupOldFiles()
         │
         ├─ Lee /downloads/
         ├─ Busca archivos reel_*.mp4
         ├─ Compara timestamp > 2 horas
         │
         └─ fs.unlink() ← Elimina
```

---

## 🚨 Error Handling

```
Error en URL
├─ ValidationError (400)
└─ Mensaje: "URL inválida"

Error en yt-dlp
├─ ProcessingError (500)
└─ Mensaje: "yt-dlp no está instalado"

Video privado
├─ ProcessingError (500)
└─ Mensaje: "Video privado o no accesible"

Timeout
├─ ProcessingError (500)
└─ Mensaje: "Timeout: descarga tomó demasiado tiempo"

Rate limit excedido
├─ 429 Too Many Requests
└─ Mensaje: "Demasiadas descargas, intenta más tarde"
```

---

## 📈 Escalabilidad Futura

```
Ahora                       Futuro
─────────────────────────────────
1 endpoint                  N endpoints
Local files                 Base de datos
Sin autenticación          Autenticación + JWT
Sin historial              Historial de descargas
MP4 solo                   Múltiples formatos
Instagram/Facebook         Más plataformas (TikTok, YT)
Descarga individual        Cola de descargas
Sin compresión             Compresión opcional
```

---

Este archivo es una guía visual del flujo de la aplicación.
Para más detalles técnicos, ver [ARCHITECTURE.md](ARCHITECTURE.md)
