#!/usr/bin/env node

/**
 * Script de verificación pre-requisitos
 * Ejecutar: node verify-setup.js
 * Verifica que todas las herramientas necesarias estén instaladas
 */

import { execSync } from 'child_process';
import { existsSync } from 'fs';

const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

const log = {
  ok: (msg) => console.log(`${colors.green}✅ ${msg}${colors.reset}`),
  error: (msg) => console.log(`${colors.red}❌ ${msg}${colors.reset}`),
  warn: (msg) => console.log(`${colors.yellow}⚠️  ${msg}${colors.reset}`),
  info: (msg) => console.log(`${colors.cyan}ℹ️  ${msg}${colors.reset}`),
};

function checkCommand(command, displayName) {
  try {
    const output = execSync(`${command} --version`, { encoding: 'utf-8' });
    const version = output.split('\n')[0].trim();
    log.ok(`${displayName} instalado: ${version}`);
    return true;
  } catch {
    log.error(`${displayName} no está instalado o no está en PATH`);
    return false;
  }
}

function checkDirectory(path, name) {
  if (existsSync(path)) {
    log.ok(`Directorio ${name} existe`);
    return true;
  } else {
    log.warn(`Directorio ${name} no encontrado`);
    return false;
  }
}

console.log('\n📋 Verificando pre-requisitos para Reel Downloader...\n');

let allOk = true;

// Node.js
log.info('Verificando Node.js...');
allOk &= checkCommand('node', 'Node.js');

// npm
log.info('Verificando npm...');
allOk &= checkCommand('npm', 'npm');

// yt-dlp
console.log('');
log.info('Verificando yt-dlp (obligatorio)...');
if (!checkCommand('yt-dlp', 'yt-dlp')) {
  allOk = false;
  log.warn('Instálalo con: pip install yt-dlp');
}

// FFmpeg
console.log('');
log.info('Verificando ffmpeg (recomendado)...');
if (!checkCommand('ffmpeg', 'ffmpeg')) {
  log.warn('Recomendado pero no obligatorio. Ver INSTALL_DEPENDENCIES.md');
}

// Directorios
console.log('');
log.info('Verificando estructura del proyecto...');
checkDirectory('backend', '/backend');
checkDirectory('frontend', '/frontend');
checkDirectory('backend/src', '/backend/src');
checkDirectory('frontend/src', '/frontend/src');

// node_modules
console.log('');
log.info('Verificando dependencias instaladas...');
const backendNodeModules = existsSync('backend/node_modules');
const frontendNodeModules = existsSync('frontend/node_modules');

if (!backendNodeModules || !frontendNodeModules) {
  log.warn('Dependencias no instaladas. Ejecuta:');
  if (!backendNodeModules) console.log('  cd backend && npm install');
  if (!frontendNodeModules) console.log('  cd frontend && npm install');
  allOk = false;
} else {
  log.ok('Dependencias instaladas');
}

// Resultado final
console.log('\n' + '='.repeat(50));
if (allOk) {
  log.ok('¡Todo está listo! Puedes ejecutar: npm run dev');
  console.log('\nPróximos pasos:');
  console.log('1. Terminal 1: cd backend && npm run dev');
  console.log('2. Terminal 2: cd frontend && npm run dev');
  console.log('3. Abre: http://localhost:5173');
} else {
  log.error('Hay problemas que resolver. Ver arriba.');
  process.exit(1);
}
console.log('='.repeat(50) + '\n');
