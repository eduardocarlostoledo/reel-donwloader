import express from 'express';
import { handleDownload } from '../controllers/downloadController.js';

const router = express.Router();

// POST /api/download - inicia descarga
router.post('/download', handleDownload);

export default router;
