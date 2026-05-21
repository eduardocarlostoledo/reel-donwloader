import { URL } from 'url';
import { ValidationError } from './errors.js';

export const validateUrl = (url) => {
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    const allowedDomains = [
      'instagram.com',
      'www.instagram.com',
      'facebook.com',
      'www.facebook.com',
      'fb.watch',
      'www.fb.watch',
    ];

    const isAllowed = allowedDomains.some(domain => hostname.includes(domain));

    if (!isAllowed) {
      throw new ValidationError(
        'URL no soportada. Solo Instagram y Facebook permitidas.'
      );
    }

    return parsedUrl.toString();
  } catch (error) {
    if (error instanceof ValidationError) throw error;
    throw new ValidationError('URL inválida');
  }
};

export const generateFilename = () => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `reel_${timestamp}_${random}.mp4`;
};

export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return '';
  return input.trim().slice(0, 2048);
};
