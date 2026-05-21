# Reel Downloader - Ejemplos y URLs de Prueba

## ✅ URLs que Funcionan

### Instagram Reels

```
https://www.instagram.com/reel/ABC123DEF456GHI/
https://www.instagram.com/reel/CoQrFfyABCDEFGH/
https://instagram.com/reel/ABC123/
```

### Instagram Posts

```
https://www.instagram.com/p/ABC123DEF456GHI/
https://instagram.com/p/CoQrFfyABC/
```

### Facebook Videos

```
https://www.facebook.com/video.php?v=1234567890123456
https://facebook.com/video.php?v=987654321098765
```

### Facebook Watch

```
https://fb.watch/a1b2c3d4/
https://www.fb.watch/xyz1a2b3/
```

---

## ❌ URLs que NO Funcionan

```
https://www.instagram.com/stories/username/  ← Stories no soportadas
https://www.instagram.com/username/           ← Perfil no soportado
https://www.instagram.com/direct/             ← Mensajes directos
https://www.tiktok.com/@user/video/123456/   ← TikTok no configurado
https://www.youtube.com/watch?v=dQw4w9WgXcQ  ← YouTube no permitido
```

---

## 🧪 Probar en Desarrollo

### Si no tienes URLs de prueba reales:

1. Abre Instagram en tu navegador
2. Ve a un reel que te guste
3. Haz clic en el botón de menú (...)
4. Selecciona "Copiar link"
5. Pega en la aplicación

O busca "Instagram reels" en Google y copia URLs públicas de reels populares.

---

## 📝 Formato de Respuesta Exitosa

```json
{
  "success": true,
  "message": "Video descargado exitosamente",
  "filename": "reel_1705328445123_a1b2c3.mp4",
  "downloadUrl": "/downloads/reel_1705328445123_a1b2c3.mp4"
}
```

El archivo estará disponible 2 horas en la carpeta `/backend/downloads/`.

---

## 📊 Casos de Error Comunes

### Error 1: URL inválida

```
Usuario: "hola mundo"
Respuesta: "URL inválida"
Solución: Pegar una URL completa con https://
```

### Error 2: Dominio no soportado

```
Usuario: "https://www.twitter.com/user/status/123"
Respuesta: "URL no soportada. Solo Instagram y Facebook permitidas."
Solución: Usar solo Instagram o Facebook
```

### Error 3: yt-dlp no instalado

```
Respuesta: "yt-dlp no está instalado. Por favor, instala yt-dlp primero."
Solución: Ver INSTALL_DEPENDENCIES.md
```

### Error 4: Video privado

```
Respuesta: "Video privado o no accesible"
Solución: El video es privado o tiene restricciones
```

### Error 5: Timeout

```
Respuesta: "Timeout: descarga tomó demasiado tiempo"
Solución: Video muy pesado o conexión lenta. Intenta de nuevo.
```

### Error 6: Rate limit

```
Respuesta: "Demasiadas descargas, intenta más tarde"
Solución: Esperó 15 minutos. Máximo 30 descargas por IP.
```

---

## 🧪 Probar API Directamente

Si quieres probar la API sin la UI:

### Con curl (Windows PowerShell):

```powershell
$url = "https://www.instagram.com/reel/ABC123/"
$body = @{ url = $url } | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:3000/api/download" `
  -Method POST `
  -Headers @{"Content-Type"="application/json"} `
  -Body $body
```

### Con curl (Mac/Linux):

```bash
curl -X POST http://localhost:3000/api/download \
  -H "Content-Type: application/json" \
  -d '{"url":"https://www.instagram.com/reel/ABC123/"}'
```

### Con Postman:

1. Abre Postman
2. Nueva request POST
3. URL: `http://localhost:3000/api/download`
4. Body → raw → JSON:
```json
{
  "url": "https://www.instagram.com/reel/ABC123/"
}
```
5. Send

---

## 📸 Simular Diferentes Dispositivos

En DevTools del navegador (F12):

1. Presiona `Ctrl+Shift+M` (o el ícono de dispositivo)
2. Selecciona un dispositivo (iPhone, iPad, etc.)
3. Recarga la página

La UI es completamente responsive.

---

## 🔍 Debug de la Aplicación

### Ver logs del backend:

```
Terminal con "npm run dev" muestra:
📥 Descargando: https://...
💾 Guardando como: reel_1234567890_abcdef.mp4
✅ Descarga completada: reel_1234567890_abcdef.mp4
```

### Ver logs del navegador:

F12 → Console → Mira errores o mensajes

### Ver requests/responses:

F12 → Network → Busca "download" → Mira los requests POST

---

## 💡 Tips

1. **Descarga rápida:** Los reels MP4 suelen ser < 30MB
2. **Mejor experiencia:** Usa URLs completas, no acortadas
3. **Si falla:** Espera 1 minuto e intenta de nuevo
4. **Instagram privada:** Solo videos públicos funcionan
5. **Facebook:** Algunos videos requieren que estés logueado

---

¡Listo para descargar tus reels! 🎬
