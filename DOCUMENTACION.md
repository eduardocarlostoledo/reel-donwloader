# 📖 DOCUMENTACIÓN - Índice Completo

Bienvenido a **Reel Downloader**, una aplicación fullstack profesional para descargar videos de Instagram y Facebook localmente.

---

## 🚀 ¿Por dónde empiezo?

### 1️⃣ Instalación Rápida (5 minutos)

**Lee:** [QUICKSTART_WINDOWS.md](QUICKSTART_WINDOWS.md) si estás en Windows

O continúa aquí para cualquier SO:

```bash
# 1. Instalar yt-dlp (ver INSTALL_DEPENDENCIES.md)
yt-dlp --version  # Verificar

# 2. Instalar backend
cd backend
npm install

# 3. Instalar frontend  
cd ../frontend
npm install

# 4. Ejecutar (en dos terminales diferentes)
# Terminal 1: cd backend && npm run dev
# Terminal 2: cd frontend && npm run dev

# 5. Abrir http://localhost:5173
```

---

## 📚 Documentación Completa

### Para Empezar Rápido

| Documento | Contenido | Público |
|-----------|----------|---------|
| [README.md](README.md) | Guía completa, requisitos, instalación, uso | Todos |
| [QUICKSTART_WINDOWS.md](QUICKSTART_WINDOWS.md) | Pasos simplificados para Windows | Windows |
| [INSTALL_DEPENDENCIES.md](INSTALL_DEPENDENCIES.md) | Instalación de yt-dlp y ffmpeg | Todos |

### Para Probar

| Documento | Contenido | Público |
|-----------|----------|---------|
| [EXAMPLES_AND_TESTING.md](EXAMPLES_AND_TESTING.md) | URLs de prueba, casos de error, debugging | Todos |

### Para Desarrolladores

| Documento | Contenido | Público |
|-----------|----------|---------|
| [ARCHITECTURE.md](ARCHITECTURE.md) | Arquitectura técnica, flow, extensibilidad | Devs |

---

## 🏗️ Estructura del Proyecto

```
reel-downloader/
├── backend/                          # Servidor Express
│   ├── src/
│   │   ├── server.js                # App principal
│   │   ├── controllers/             # Lógica de negocio
│   │   ├── routes/                  # Endpoints
│   │   ├── middleware/              # Error handling
│   │   └── utils/                   # Helpers
│   ├── downloads/                   # Videos (temporal)
│   ├── package.json
│   ├── .env
│   └── node_modules/
│
├── frontend/                         # React + Vite
│   ├── src/
│   │   ├── components/              # Componentes React
│   │   ├── services/                # Cliente API
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   ├── .env
│   └── node_modules/
│
├── README.md                         # Documentación principal
├── ARCHITECTURE.md                   # Detalles técnicos
├── QUICKSTART_WINDOWS.md             # Quick start para Windows
├── INSTALL_DEPENDENCIES.md           # Instalar yt-dlp y ffmpeg
├── EXAMPLES_AND_TESTING.md           # URLs de prueba
├── start.ps1                         # Script inicio (Windows)
├── start.sh                          # Script inicio (Mac/Linux)
└── .gitignore

```

---

## ⚡ Comandos Rápidos

### Backend

```bash
cd backend

npm install              # Instalar dependencias
npm run dev              # Desarrollo (con nodemon)
npm run start            # Producción
npm run clean            # Limpiar archivos temporales
```

### Frontend

```bash
cd frontend

npm install              # Instalar dependencias
npm run dev              # Desarrollo (con HMR)
npm run build            # Build optimizado
npm run preview          # Preview del build
```

---

## 🎯 Funcionalidad

### Lo que hace

✅ Descargar reels de Instagram  
✅ Descargar videos de Facebook  
✅ Guardar MP4 localmente  
✅ Interfaz simple y moderna  
✅ Validación de URLs  
✅ Manejo robusto de errores  
✅ Limpieza automática cada 2 horas  

### Lo que NO hace

❌ Autenticación  
❌ Subir a la nube  
❌ Compartir videos (es local)  
❌ Convertir formatos (solo MP4)  
❌ Descargar Stories o contenido privado  

---

## 🔧 Tech Stack

### Frontend
- React 18
- Vite 5
- TailwindCSS 3
- Fetch API

### Backend
- Node.js 16+
- Express 4
- Helmet (seguridad)
- Rate Limit

### Sistema
- yt-dlp (descarga)
- FFmpeg (opcional)
- child_process (ejecución)

---

## 📋 Pre-requisitos

### Instalados

- ✅ Node.js 16+ con npm
- ✅ yt-dlp (obligatorio)
- ✅ FFmpeg (recomendado)
- ✅ Git (opcional)

Verifica:

```bash
node --version          # v18.0.0 o superior
npm --version           # 9.0.0 o superior
yt-dlp --version        # v2024.01.01 o similar
ffmpeg -version         # opcional pero recomendado
```

---

## 🎬 Uso

1. **Abre** http://localhost:5173
2. **Pega** URL de Instagram o Facebook
3. **Presiona** "Descargar"
4. **Espera** a que procese (10-30 segundos)
5. **Descarga** el MP4

URLs válidas:
- `https://www.instagram.com/reel/ABC123/`
- `https://www.instagram.com/p/XYZ789/`
- `https://facebook.com/video.php?v=123456`
- `https://fb.watch/xyz123/`

---

## 🛡️ Seguridad

- Validación strict de URLs
- Rate limiting (30 req/15min)
- Helmet.js para headers HTTP
- Input sanitization
- Filenames seguros
- CORS configurado

---

## 🐛 Troubleshooting

### "yt-dlp no está instalado"

```bash
pip install --upgrade yt-dlp
```

Ver [INSTALL_DEPENDENCIES.md](INSTALL_DEPENDENCIES.md)

### "CORS error"

Asegúrate de:
- Backend en http://localhost:3000
- Frontend en http://localhost:5173
- .env configurado correctamente

### "Port already in use"

Cambia en `backend/.env`:
```
PORT=3001
```

Ver [README.md](README.md) para más soluciones.

---

## 🚀 Primeros Pasos

### Opción A: Script automático (Windows)

```powershell
.\start.ps1
```

### Opción B: Script automático (Mac/Linux)

```bash
bash start.sh
```

### Opción C: Manual

**Terminal 1:**
```bash
cd backend
npm run dev
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

---

## 📝 Próximos Pasos

Después de que esté funcionando:

1. Lee [EXAMPLES_AND_TESTING.md](EXAMPLES_AND_TESTING.md) para casos de prueba
2. Consulta [ARCHITECTURE.md](ARCHITECTURE.md) si quieres entender el código
3. Modifica según necesites (ver "Extensibilidad" en ARCHITECTURE.md)

---

## 🤝 Contribuciones

El código está diseñado para ser fácil de extender:

- Agregar soporte para TikTok (1 línea)
- Agregar soporte para YouTube (1 línea)
- Cambiar formato de salida
- Agregar more endpoints

Ver [ARCHITECTURE.md](ARCHITECTURE.md#extensibilidad) para detalles.

---

## 📄 Licencia

MIT - Libre para uso personal y comercial.

---

## ✨ Status

- ✅ Backend: Funcional
- ✅ Frontend: Funcional
- ✅ yt-dlp integration: Funcional
- ✅ Documentación: Completa

---

## 🎯 Quick Reference

| Necesidad | Documento |
|-----------|-----------|
| Instalar por primera vez | [README.md](README.md) |
| Instalar en Windows rápido | [QUICKSTART_WINDOWS.md](QUICKSTART_WINDOWS.md) |
| Instalar yt-dlp/ffmpeg | [INSTALL_DEPENDENCIES.md](INSTALL_DEPENDENCIES.md) |
| Probar la aplicación | [EXAMPLES_AND_TESTING.md](EXAMPLES_AND_TESTING.md) |
| Entender el código | [ARCHITECTURE.md](ARCHITECTURE.md) |
| Resolver problemas | [README.md](README.md#solución-de-problemas) |

---

**¿Listo para empezar? Abre [README.md](README.md)**

🎬 ¡Disfruta descargando tus reels!
