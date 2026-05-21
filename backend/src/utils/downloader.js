import { exec, spawn } from 'child_process';
import { promisify } from 'util';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { ProcessingError } from './errors.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const execAsync = promisify(exec);

export const downloadVideo = async (url, filename) => {
  const downloadsPath = join(__dirname, '../../downloads');
  const outputPath = join(downloadsPath, filename);

  return new Promise((resolve, reject) => {
    const command = `yt-dlp -f mp4 -o "${outputPath}" "${url}"`;

    const timeout = setTimeout(() => {
      reject(new ProcessingError('Timeout: descarga tomó demasiado tiempo'));
    }, 300000); // 5 minutos

    exec(command, (error, stdout, stderr) => {
      clearTimeout(timeout);

      if (error) {
        console.error('yt-dlp error:', error.message);

        if (error.message.includes('is not recognized')) {
          reject(new ProcessingError('yt-dlp no está instalado'));
        } else if (error.message.includes('404')) {
          reject(new ProcessingError('Video no encontrado'));
        } else if (error.message.includes('Private')) {
          reject(new ProcessingError('Video privado o no accesible'));
        } else {
          reject(
            new ProcessingError(`Error en la descarga: ${error.message}`)
          );
        }
      } else {
        console.log('✅ Descarga completada:', filename);
        resolve({ filename, success: true });
      }
    });
  });
};

export const checkYtDlpInstalled = async () => {
  try {
    await execAsync('yt-dlp --version');
    return true;
  } catch {
    return false;
  }
};

export const checkFFmpegInstalled = async () => {
  try {
    await execAsync('ffmpeg -version');
    return true;
  } catch {
    return false;
  }
};
