# 📥 Guía de Instalación - Dependencias del Sistema

Este archivo te guía por la instalación de **yt-dlp** y **ffmpeg**, que son necesarios para descargar videos.

---

## 🪟 WINDOWS

### 1. Instalar yt-dlp

#### Opción A: Con winget (Más fácil)

```powershell
# Abre PowerShell
winget install yt-dlp.yt-dlp

# Espera a que termine
# Cierra y reabre PowerShell

# Verifica
yt-dlp --version
```

Si sale `yt-dlp version X.X.X`, está instalado. ✅

#### Opción B: Con pip (Si tienes Python)

```powershell
# Abre PowerShell

# Verifica que tengas Python
python --version

# Si sale una versión, instala yt-dlp
pip install yt-dlp

# Verifica
yt-dlp --version
```

#### Opción C: Manual (Descarga directa)

1. Ve a: https://github.com/yt-dlp/yt-dlp/releases
2. Busca la última versión
3. Descarga `yt-dlp.exe`
4. Copia el archivo a una carpeta (ej: `C:\tools\`)
5. Agrega esa carpeta al PATH de Windows:
   - Tecla Windows + X → System
   - Advanced system settings → Environment Variables
   - Path → Edit → New → `C:\tools\`
   - Aceptar
6. Reabre PowerShell y verifica: `yt-dlp --version`

### 2. Instalar FFmpeg

#### Opción A: Con winget (Más fácil)

```powershell
winget install ffmpeg

# Espera
# Reabre PowerShell

# Verifica
ffmpeg -version
```

#### Opción B: Con Chocolatey

```powershell
# Si tienes choco instalado
choco install ffmpeg

# Verifica
ffmpeg -version
```

#### Opción C: Manual

1. Ve a: https://ffmpeg.org/download.html
2. Descarga la versión "Full" para Windows
3. Extrae el ZIP a una carpeta (ej: `C:\ffmpeg\`)
4. Agrega esa carpeta al PATH (igual que yt-dlp arriba)
5. Verifica: `ffmpeg -version`

---

## 🍎 MACOS

### 1. Instalar yt-dlp

```bash
# Con Homebrew (recomendado)
brew install yt-dlp

# Verifica
yt-dlp --version

# O con pip si tienes Python
pip install yt-dlp
```

### 2. Instalar FFmpeg

```bash
brew install ffmpeg

# Verifica
ffmpeg -version
```

---

## 🐧 LINUX (Ubuntu/Debian)

### 1. Instalar yt-dlp

```bash
# Con apt (recomendado)
sudo apt update
sudo apt install yt-dlp

# Verifica
yt-dlp --version

# O con pip
pip install yt-dlp
```

### 2. Instalar FFmpeg

```bash
sudo apt install ffmpeg

# Verifica
ffmpeg -version
```

### Otras distribuciones:

**Fedora/RHEL:**
```bash
sudo dnf install yt-dlp ffmpeg
```

**Arch Linux:**
```bash
sudo pacman -S yt-dlp ffmpeg
```

---

## ⚠️ Solución de Problemas

### ❌ "yt-dlp no está instalado"

```powershell
# Windows: Verifica PATH
echo $env:Path

# Si no ves yt-dlp, agrega la carpeta manualmente
# Opción más segura: reinstala con pip
pip install --upgrade yt-dlp
```

### ❌ "pip no es un comando"

Necesitas instalar Python:
1. Ve a https://www.python.org/downloads/
2. Descarga Python 3.10+
3. Durante instalación, marca "Add Python to PATH" ✅
4. Reabre PowerShell
5. Intenta `pip install yt-dlp` de nuevo

### ❌ "Command not found"

En Mac/Linux:

```bash
# Verifica instalación
which yt-dlp
which ffmpeg

# Si no aparecen, reinstala
brew install yt-dlp ffmpeg

# O con apt
sudo apt install yt-dlp ffmpeg
```

### ❌ "Permission denied"

```bash
# En Mac/Linux, necesitas permisos
sudo chown -R $(whoami) /usr/local/bin/yt-dlp
```

---

## ✅ Verificación Completa

Después de instalar, verifica que todo funcione:

```powershell
# Windows PowerShell
yt-dlp --version
ffmpeg -version

# Mac/Linux Terminal
yt-dlp --version
ffmpeg -version

# Prueba descarga (opcional)
# Descarga un video de prueba de YouTube
yt-dlp "https://www.youtube.com/watch?v=dQw4w9WgXcQ" -o "test.mp4"
```

Si termina sin errores, está todo listo. ✅

---

## 🔄 Actualizar yt-dlp

yt-dlp se actualiza constantemente para soportar nuevas plataformas.

```powershell
# Windows / Mac / Linux
pip install --upgrade yt-dlp

# O si lo instalaste con brew
brew upgrade yt-dlp
```

Si Instagram o Facebook dejan de funcionar, intenta actualizar primero.

---

## 📞 Soporte

- **yt-dlp issues:** https://github.com/yt-dlp/yt-dlp/issues
- **FFmpeg docs:** https://ffmpeg.org/documentation.html
- **Python issues:** https://www.python.org/

---

Una vez instaladas estas herramientas, vuelve al README.md para instalar el proyecto.
