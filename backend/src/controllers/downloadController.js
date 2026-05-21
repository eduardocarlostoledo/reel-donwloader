import {
  validateUrl,
  generateFilename,
  sanitizeInput,
} from '../utils/validation.js';
import { downloadVideo, checkYtDlpInstalled } from '../utils/downloader.js';
import { ValidationError, ProcessingError } from '../utils/errors.js';

export const handleDownload = async (req, res, next) => {
  try {
    const { url } = req.body;

    // Validaciones
    if (!url) {
      throw new ValidationError('URL es requerida');
    }

    const sanitizedUrl = sanitizeInput(url);

    if (sanitizedUrl.length < 10) {
      throw new ValidationError('URL inválida');
    }

    // Validar que sea Instagram o Facebook
    const validatedUrl = validateUrl(sanitizedUrl);

    // Verificar yt-dlp
    const isYtDlpInstalled = await checkYtDlpInstalled();
    if (!isYtDlpInstalled) {
      throw new ProcessingError(
        'yt-dlp no está instalado. Por favor, instala yt-dlp primero.'
      );
    }

    // Generar filename único
    const filename = generateFilename();

    console.log(`📥 Descargando: ${validatedUrl}`);
    console.log(`💾 Guardando como: ${filename}`);

    // Iniciar descarga
    await downloadVideo(validatedUrl, filename);

    // Generar URL de descarga
    const downloadUrl = `/downloads/${filename}`;

    res.json({
      success: true,
      message: 'Video descargado exitosamente',
      filename,
      downloadUrl,
      filesize: null, // Se podría obtener del sistema de archivos
    });
  } catch (error) {
    next(error);
  }
};

export const handleDownloadFile = async (req, res, next) => {
  try {
    const { filename } = req.params;

    // Validar filename
    if (!filename.startsWith('reel_') || !filename.endsWith('.mp4')) {
      throw new ValidationError('Nombre de archivo inválido');
    }

    // El archivo se sirve automáticamente con express.static
    res.download(`downloads/${filename}`, (err) => {
      if (err && !res.headersSent) {
        throw new ValidationError('No se puede descargar el archivo');
      }
    });
  } catch (error) {
    next(error);
  }
};
