# 🏗️ Architecture & Technical Notes

## Estructura Técnica

### Backend: Node.js + Express

#### Flow de Descarga

```
Cliente (Frontend)
    ↓
POST /api/download { url }
    ↓
validateUrl() → Verifica que sea Instagram/Facebook
    ↓
checkYtDlpInstalled() → Verifica que yt-dlp exista
    ↓
generateFilename() → Crea filename único
    ↓
downloadVideo() → Ejecuta yt-dlp con child_process
    ↓
Archivo guardado en /backend/downloads/
    ↓
Response: { success: true, downloadUrl, filename }
    ↓
Cliente descarga vía GET /downloads/:filename
```

#### Componentes Backend

**server.js**
- Express app setup
- Middleware (helmet, cors, rate-limit)
- Health check endpoint
- Static serving de descargas

**controllers/downloadController.js**
- `handleDownload()` - Orquesta la descarga
- Validaciones principales
- Respuestas

**routes/download.js**
- Define endpoints de la API
- POST /api/download

**middleware/errorHandler.js**
- Captura errores globales
- Formatea respuestas de error

**utils/validation.js**
- `validateUrl()` - Verifica URL
- `generateFilename()` - Crea nombres únicos
- `sanitizeInput()` - Limpia inputs

**utils/downloader.js**
- `downloadVideo()` - Ejecuta yt-dlp
- `checkYtDlpInstalled()` - Verifica dependencias
- `checkFFmpegInstalled()` - Verifica ffmpeg

**utils/cleanup.js**
- `initCleanupSchedule()` - Inicia limpieza cada 30 min
- `cleanupOldFiles()` - Elimina archivos > 2 horas

---

### Frontend: React + Vite + TailwindCSS

#### Component Hierarchy

```
App.jsx
  └── DownloadContainer.jsx
      ├── InputForm.jsx
      ├── LoadingSpinner.jsx
      ├── ErrorMessage.jsx
      └── ResultCard.jsx
```

**App.jsx**
- Root component
- Monta DownloadContainer

**DownloadContainer.jsx**
- State management (loading, error, result)
- Orquesta el flujo
- Renderiza componentes condicionalmente

**InputForm.jsx**
- Input para pegar URL
- Botón de envío
- Validación local básica

**LoadingSpinner.jsx**
- Muestra spinner durante descarga
- Feedback visual

**ErrorMessage.jsx**
- Muestra mensaje de error
- Estilos rojos

**ResultCard.jsx**
- Muestra éxito
- Botón de descarga del MP4
- Botón para otra descarga

**services/api.js**
- Cliente HTTP (fetch)
- `downloadAPI.download(url)` - Llama backend

---

## Seguridad

### Rate Limiting
```javascript
15 minutes window
30 requests por IP
```

### Input Validation
- URLs validadas contra whitelist de dominios
- Filenames sanitizados
- Inputs limitados a 2048 caracteres

### Headers Seguridad
```
Helmet.js activa:
- X-Frame-Options
- X-Content-Type-Options
- Strict-Transport-Security
- Content-Security-Policy
```

### CORS
Solo permite requests desde:
```
http://localhost:5173 (desarrollo)
```

---

## Errores Esperados

### ValidationError (400)
- URL inválida
- Dominio no permitido
- Input vacío

### ProcessingError (500)
- yt-dlp no encontrado
- Video privado
- Timeout en descarga
- Fallo de yt-dlp

### NotFoundError (404)
- Archivo no encontrado

---

## Limpieza Automática

```javascript
Cada 30 minutos:
  - Lee carpeta downloads/
  - Busca archivos > 2 horas
  - Los elimina
  - Logs en console
```

---

## yt-dlp Command

```bash
yt-dlp -f mp4 -o "downloads/%(id)s.%(ext)s" "URL"
```

- `-f mp4` - Formato MP4 (con ffmpeg)
- `-o` - Output path
- `%(id)s` - ID del video
- `%(ext)s` - Extensión

Si ffmpeg no está:
```bash
yt-dlp -f best -o "downloads/%(id)s.%(ext)s" "URL"
```

---

## Performance

- Descarga en background (no bloquea)
- Timouts configurados (5 minutos)
- Rate limiting previene DDoS
- Limpieza automática ahorra espacio

---

## Extensibilidad

### Agregar soporte para TikTok

En `validation.js`:
```javascript
allowedDomains.push('tiktok.com', 'www.tiktok.com', 'vm.tiktok.com');
```

Eso es todo. yt-dlp ya soporta TikTok.

### Agregar soporte para YouTube

```javascript
allowedDomains.push('youtube.com', 'www.youtube.com', 'youtu.be');
```

### Cambiar timeout

En `downloader.js`:
```javascript
const timeout = setTimeout(() => {
  // Cambiar 300000 (5 min) a otra cantidad
}, 300000);
```

---

## Debugging

### Ver logs del backend
```bash
npm run dev
```

Mira la consola para logs de descarga.

### Ver logs del navegador
F12 → Console

Mira Network para ver requests/responses de la API.

### Probar API manualmente

```powershell
$url = "https://www.instagram.com/reel/ABC123/"
$body = @{ url = $url } | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/download" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

---

## Stack Justificación

**Express:** 
- Simple, fast, probado
- Perfecto para un solo endpoint

**React:** 
- Gestión de estado fácil
- Componentizado

**Vite:** 
- Build rápido
- HMR excelente

**TailwindCSS:** 
- CSS utility-first
- Diseño consistente sin escribir CSS manual

**yt-dlp:** 
- Activamente mantenido
- Funciona con Instagram/Facebook
- No necesita API keys

---

## Limitaciones Conocidas

1. Solo MP4 (otros formatos pueden agregarse)
2. Videos > 500MB pueden tomar mucho
3. Instagram/Facebook pueden bloquear temporalmente
4. Requiere conexión internet
5. Solo 30 requests por 15 minutos

---

## Mejoras Futuras

- [ ] Soporte para múltiples formatos
- [ ] Cola de descargas
- [ ] Historial local
- [ ] Compresión de video
- [ ] Preview de thumbnail
- [ ] Descarga batch

---

Documento técnico creado para referencia y extensibilidad. 
