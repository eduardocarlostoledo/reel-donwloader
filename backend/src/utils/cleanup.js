import { promises as fs } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const DOWNLOADS_PATH = join(__dirname, '../../downloads');
const MAX_AGE_HOURS = 2; // Borrar archivos mayores a 2 horas

export const initCleanupSchedule = () => {
  // Ejecutar limpieza cada 30 minutos
  const interval = 30 * 60 * 1000;

  setInterval(() => {
    cleanupOldFiles().catch(err =>
      console.error('Error en limpieza automática:', err.message)
    );
  }, interval);

  console.log('🧹 Limpieza automática activada (cada 30 minutos)');
};

export const cleanupOldFiles = async () => {
  try {
    const files = await fs.readdir(DOWNLOADS_PATH);
    const now = Date.now();
    const maxAge = MAX_AGE_HOURS * 60 * 60 * 1000;

    let deleted = 0;

    for (const file of files) {
      if (!file.startsWith('reel_')) continue;

      const filePath = join(DOWNLOADS_PATH, file);
      const stats = await fs.stat(filePath);
      const age = now - stats.mtimeMs;

      if (age > maxAge) {
        await fs.unlink(filePath);
        deleted++;
        console.log(`🗑️  Eliminado: ${file} (${Math.round(age / 1000 / 60)} min)`);
      }
    }

    if (deleted > 0) {
      console.log(`✅ Limpieza: ${deleted} archivos eliminados`);
    }
  } catch (error) {
    console.error('Error limpiando archivos:', error.message);
  }
};
