import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import type { Plugin } from 'vite';

const MAX_DATA_BYTES = 30 * 1024 * 1024; // 30MB for global catalog
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024; // 15MB
const ALLOWED_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.svg',
  '.gif',
  '.pdf',
]);
const ALLOWED_IMAGE_EXTENSIONS = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
]);

function readBody(req: IncomingMessage, maxBytes: number): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let total = 0;
    req.on('data', (chunk: Buffer) => {
      total += chunk.length;
      if (total > maxBytes) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      resolve(Buffer.concat(chunks).toString('utf8'));
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function sanitizeBaseName(name: string): string {
  const base = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return base || 'asset';
}

function isAllowedWikimediaUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    return (
      parsed.hostname === 'upload.wikimedia.org' ||
      parsed.hostname === 'thumb.wikimedia.org' ||
      parsed.hostname.endsWith('.wikimedia.org')
    );
  } catch {
    return false;
  }
}

function extFromContentType(ct: string | null, fallbackUrl: string): string {
  const lower = (ct || '').toLowerCase();
  if (lower.includes('image/jpeg')) return '.jpg';
  if (lower.includes('image/png')) return '.png';
  if (lower.includes('image/webp')) return '.webp';
  if (lower.includes('image/gif')) return '.gif';
  try {
    const ext = path.extname(new URL(fallbackUrl).pathname).toLowerCase();
    if (ALLOWED_IMAGE_EXTENSIONS.has(ext)) return ext;
  } catch {
    // ignore
  }
  return '.jpg';
}

export function localGalleryStoragePlugin(): Plugin {
  return {
    name: 'local-gallery-storage',
    apply: 'serve',
    configureServer(server) {
      const rootDir = server.config.root;
      const dataDir = path.join(rootDir, 'public', 'data');
      const dataFile = path.join(dataDir, 'gallery-data.json');
      const catalogFile = path.join(dataDir, 'catalog-models.json');
      const uploadDir = path.join(rootDir, 'public', 'uploads');
      const wikiUploadDir = path.join(uploadDir, 'wiki');

      server.middlewares.use(async (req, res, next) => {
        const urlPath = (req.url || '').split('?')[0];

        if (urlPath === '/api/health' && req.method === 'GET') {
          sendJson(res, 200, { mode: 'local-dev', writable: true });
          return;
        }

        if (urlPath === '/api/data' && req.method === 'POST') {
          try {
            const raw = await readBody(req, MAX_DATA_BYTES);
            const parsed = JSON.parse(raw) as {
              version?: number;
              brands?: unknown;
              devices?: unknown;
              panels?: unknown;
              glossary?: unknown;
              updatedAt?: string;
            };

            if (!Array.isArray(parsed.devices) || !Array.isArray(parsed.panels)) {
              sendJson(res, 400, {
                ok: false,
                error: 'Invalid payload: expected { devices: [], panels: [] }',
              });
              return;
            }

            const payload = {
              version: typeof parsed.version === 'number' ? parsed.version : 2,
              updatedAt: parsed.updatedAt || new Date().toISOString(),
              brands: Array.isArray(parsed.brands) ? parsed.brands : [],
              devices: parsed.devices,
              panels: parsed.panels,
              glossary: Array.isArray(parsed.glossary) ? parsed.glossary : [],
            };

            await fs.promises.mkdir(dataDir, { recursive: true });
            const tempFile = `${dataFile}.tmp`;
            const formatted = JSON.stringify(payload, null, 2);
            await fs.promises.writeFile(tempFile, formatted, 'utf8');
            await fs.promises.rename(tempFile, dataFile);

            sendJson(res, 200, {
              ok: true,
              updatedAt: payload.updatedAt,
            });
          } catch (err) {
            const message = err instanceof Error ? err.message : 'Write failed';
            const status = message === 'PAYLOAD_TOO_LARGE' ? 413 : 500;
            sendJson(res, status, { ok: false, error: message });
          }
          return;
        }

        if (urlPath === '/api/catalog' && req.method === 'POST') {
          try {
            const raw = await readBody(req, MAX_DATA_BYTES);
            const parsed = JSON.parse(raw) as {
              version?: number;
              updatedAt?: string;
              models?: unknown;
            };

            if (!Array.isArray(parsed.models)) {
              sendJson(res, 400, {
                ok: false,
                error: 'Invalid payload: expected { models: [] }',
              });
              return;
            }

            const payload = {
              version: typeof parsed.version === 'number' ? parsed.version : 3,
              updatedAt: parsed.updatedAt || new Date().toISOString(),
              models: parsed.models,
            };

            await fs.promises.mkdir(dataDir, { recursive: true });
            const tempFile = `${catalogFile}.tmp`;
            const formatted = JSON.stringify(payload, null, 2);
            await fs.promises.writeFile(tempFile, formatted, 'utf8');
            await fs.promises.rename(tempFile, catalogFile);

            sendJson(res, 200, {
              ok: true,
              updatedAt: payload.updatedAt,
              count: payload.models.length,
            });
          } catch (err) {
            const message = err instanceof Error ? err.message : 'Write catalog failed';
            const status = message === 'PAYLOAD_TOO_LARGE' ? 413 : 500;
            sendJson(res, status, { ok: false, error: message });
          }
          return;
        }

        if (urlPath === '/api/upload' && req.method === 'POST') {
          try {
            const raw = await readBody(req, MAX_UPLOAD_BYTES);
            const parsed = JSON.parse(raw) as {
              filename?: string;
              dataUrl?: string;
            };

            if (
              typeof parsed.filename !== 'string' ||
              typeof parsed.dataUrl !== 'string'
            ) {
              sendJson(res, 400, {
                ok: false,
                error: 'Invalid payload: filename and dataUrl required',
              });
              return;
            }

            const ext = path.extname(parsed.filename).toLowerCase();
            if (!ALLOWED_EXTENSIONS.has(ext)) {
              sendJson(res, 400, {
                ok: false,
                error: `Unsupported file extension: ${ext}`,
              });
              return;
            }

            const match = /^data:([^;]+);base64,(.+)$/s.exec(parsed.dataUrl);
            if (!match) {
              sendJson(res, 400, {
                ok: false,
                error: 'Invalid base64 dataUrl format',
              });
              return;
            }

            const baseName = sanitizeBaseName(
              path.basename(parsed.filename, ext),
            );
            const stamp = Date.now().toString(36);
            const safeName = `${baseName}-${stamp}${ext}`;
            const targetPath = path.join(uploadDir, safeName);

            await fs.promises.mkdir(uploadDir, { recursive: true });
            const buffer = Buffer.from(match[2], 'base64');
            await fs.promises.writeFile(targetPath, buffer);

            sendJson(res, 200, {
              ok: true,
              path: `./uploads/${safeName}`,
            });
          } catch (err) {
            const message = err instanceof Error ? err.message : 'Upload failed';
            const status = message === 'PAYLOAD_TOO_LARGE' ? 413 : 500;
            sendJson(res, status, { ok: false, error: message });
          }
          return;
        }

        if (urlPath === '/api/fetch-image' && req.method === 'POST') {
          try {
            const raw = await readBody(req, 64 * 1024);
            const parsed = JSON.parse(raw) as {
              url?: string;
              filename?: string;
            };

            if (typeof parsed.url !== 'string' || !isAllowedWikimediaUrl(parsed.url)) {
              sendJson(res, 400, {
                ok: false,
                error: 'Only HTTPS *.wikimedia.org URLs are permitted',
              });
              return;
            }

            const imgRes = await fetch(parsed.url, {
              headers: {
                'User-Agent':
                  'AutoDexGallery/2.0 (Educational Industrial Automation Reference; https://localhost)',
                Accept: 'image/*',
              },
            });

            if (!imgRes.ok) {
              sendJson(res, 502, {
                ok: false,
                error: `Wikimedia returned HTTP ${imgRes.status}`,
              });
              return;
            }

            const arr = await imgRes.arrayBuffer();
            if (arr.byteLength > 8 * 1024 * 1024) {
              sendJson(res, 413, { ok: false, error: 'Image exceeds 8MB limit' });
              return;
            }

            const ext = extFromContentType(
              imgRes.headers.get('content-type'),
              parsed.url,
            );
            const base = sanitizeBaseName(parsed.filename || 'wiki-device');
            const stamp = Date.now().toString(36);
            const safeName = `${base}-${stamp}${ext}`;

            await fs.promises.mkdir(wikiUploadDir, { recursive: true });
            await fs.promises.writeFile(
              path.join(wikiUploadDir, safeName),
              Buffer.from(arr),
            );

            sendJson(res, 200, {
              ok: true,
              path: `./uploads/wiki/${safeName}`,
            });
          } catch (err) {
            const message = err instanceof Error ? err.message : 'Fetch image failed';
            sendJson(res, 500, { ok: false, error: message });
          }
          return;
        }

        next();
      });
    },
  };
}
