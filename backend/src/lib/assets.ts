import fs from 'fs';
import path from 'path';

const LOGOS_DIR = path.join(__dirname, '..', '..', 'assets', 'logos');
const FIRMAS_DIR = path.join(__dirname, '..', '..', 'uploads', 'firmas');

const logoCache = new Map<string, Buffer | null>();

export function loadLogoBuffer(filename: 'mineduc_2026.jpg' | 'mineduc_fu.png'): Buffer | null {
  if (logoCache.has(filename)) return logoCache.get(filename) ?? null;
  const full = path.join(LOGOS_DIR, filename);
  try {
    const buf = fs.existsSync(full) ? fs.readFileSync(full) : null;
    logoCache.set(filename, buf);
    return buf;
  } catch {
    logoCache.set(filename, null);
    return null;
  }
}

export function loadFirmaBuffer(firmaImagenArchivo?: string | null): Buffer | null {
  if (!firmaImagenArchivo) return null;
  const safeName = path.basename(firmaImagenArchivo);
  const full = path.join(FIRMAS_DIR, safeName);
  try {
    if (!fs.existsSync(full)) return null;
    return fs.readFileSync(full);
  } catch {
    return null;
  }
}

export function loadFirmaDataUrl(firmaImagenArchivo?: string | null): string | null {
  const buf = loadFirmaBuffer(firmaImagenArchivo);
  if (!buf || !firmaImagenArchivo) return null;
  const ext = path.extname(firmaImagenArchivo).toLowerCase();
  const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : 'image/png';
  return `data:${mime};base64,${buf.toString('base64')}`;
}
