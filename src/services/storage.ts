import type {
  CatalogModel,
  CatalogModelsFile,
  GalleryData,
  StorageMode,
  WikiImageCandidate,
} from '../types/gallery';
import { normalizeCategory } from '../constants/taxonomy';

const LOCAL_STORAGE_KEY = 'autodex_gallery_data_v2';
const CATALOG_STORAGE_KEY = 'autodex_catalog_models_v3';

function normalizeGalleryData(raw: Partial<GalleryData>): GalleryData {
  const brands = Array.isArray(raw.brands) ? raw.brands : [];
  const devices = Array.isArray(raw.devices)
    ? raw.devices.map((d, idx) => ({
        ...d,
        dexNumber: typeof d.dexNumber === 'number' ? d.dexNumber : idx + 1,
        category: normalizeCategory(String(d.category)),
        standards: Array.isArray(d.standards) ? d.standards : [],
        series: Array.isArray(d.series) ? d.series : [],
        relatedDeviceIds: Array.isArray(d.relatedDeviceIds) ? d.relatedDeviceIds : [],
        referenceLinks: Array.isArray(d.referenceLinks) ? d.referenceLinks : [],
        bookmarked: Boolean(d.bookmarked),
      }))
    : [];
  const panels = Array.isArray(raw.panels) ? raw.panels : [];
  const glossary = Array.isArray(raw.glossary) ? raw.glossary : [];
  return {
    version: raw.version || 2,
    updatedAt: raw.updatedAt,
    brands,
    devices,
    panels,
    glossary,
  };
}

export async function checkLocalApi(): Promise<boolean> {
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host !== 'localhost' && host !== '127.0.0.1' && host !== '[::1]') {
      return false;
    }
  }
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1200);
    const res = await fetch('/api/health', {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });
    window.clearTimeout(timer);
    if (!res.ok) return false;
    const json = (await res.json()) as { mode?: string; writable?: boolean };
    return json.mode === 'local-dev' && json.writable === true;
  } catch {
    return false;
  }
}

export async function loadGalleryData(isLocalDev: boolean): Promise<GalleryData> {
  const res = await fetch('./data/gallery-data.json', { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`Không thể tải dữ liệu thư viện (${res.status})`);
  }
  const baseData = normalizeGalleryData((await res.json()) as Partial<GalleryData>);

  if (!isLocalDev) {
    try {
      const savedRaw = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedRaw) {
        const parsed = JSON.parse(savedRaw) as Partial<GalleryData>;
        if (Array.isArray(parsed.devices) && Array.isArray(parsed.panels)) {
          const normalized = normalizeGalleryData(parsed);
          if (normalized.brands.length === 0 && baseData.brands.length > 0) {
            normalized.brands = baseData.brands;
          }
          if (normalized.glossary.length === 0 && baseData.glossary.length > 0) {
            normalized.glossary = baseData.glossary;
          }
          return normalized;
        }
      }
    } catch {
      // Ignore corrupt localStorage and use baseData
    }
  }

  return baseData;
}

export async function saveGalleryData(
  data: GalleryData,
  isLocalDev: boolean,
): Promise<{ ok: boolean; mode: StorageMode; error?: string }> {
  const payload: GalleryData = {
    version: 2,
    updatedAt: new Date().toISOString(),
    brands: data.brands || [],
    devices: data.devices || [],
    panels: data.panels || [],
    glossary: data.glossary || [],
  };

  if (isLocalDev) {
    try {
      const res = await fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as {
          error?: string;
        };
        return {
          ok: false,
          mode: 'local-dev',
          error: errBody.error || `HTTP ${res.status}`,
        };
      }
      return { ok: true, mode: 'local-dev' };
    } catch (err) {
      return {
        ok: false,
        mode: 'local-dev',
        error: err instanceof Error ? err.message : 'Lỗi ghi file JSON',
      };
    }
  }

  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(payload));
    return { ok: true, mode: 'static-localstorage' };
  } catch (err) {
    return {
      ok: false,
      mode: 'static-readonly',
      error:
        err instanceof Error
          ? err.message
          : 'Không thể lưu vào trình duyệt (có thể đầy dung lượng localStorage)',
    };
  }
}

export function clearStaticLocalOverride(): void {
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    localStorage.removeItem(CATALOG_STORAGE_KEY);
  } catch {
    // ignore
  }
}

interface CatalogLocalDelta {
  added: CatalogModel[];
  bookmarkedIds: string[];
  deletedIds?: string[];
}

export async function loadCatalogModels(isLocalDev: boolean): Promise<CatalogModel[]> {
  try {
    const res = await fetch('./data/catalog-models.json', { cache: 'no-store' });
    if (!res.ok) return [];
    const json = (await res.json()) as Partial<CatalogModelsFile>;
    const baseModels = Array.isArray(json.models)
      ? json.models.map((m) => ({
          ...m,
          category: normalizeCategory(String(m.category)),
          certifications: Array.isArray(m.certifications) ? m.certifications : [],
          bookmarked: Boolean(m.bookmarked),
        }))
      : [];

    if (!isLocalDev) {
      try {
        const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
        if (raw) {
          const delta = JSON.parse(raw) as Partial<CatalogLocalDelta>;
          const bookmarkedSet = new Set(Array.isArray(delta.bookmarkedIds) ? delta.bookmarkedIds : []);
          const deletedSet = new Set(Array.isArray(delta.deletedIds) ? delta.deletedIds : []);
          const added = Array.isArray(delta.added)
            ? delta.added.map((m) => ({
                ...m,
                category: normalizeCategory(String(m.category)),
                certifications: Array.isArray(m.certifications) ? m.certifications : [],
                bookmarked: bookmarkedSet.has(m.id) || Boolean(m.bookmarked),
                userAdded: true,
              }))
            : [];
          const existingIds = new Set(added.map((m) => m.id));
          const merged = [
            ...added,
            ...baseModels
              .filter((m) => !deletedSet.has(m.id) && !existingIds.has(m.id))
              .map((m) => ({
                ...m,
                bookmarked: bookmarkedSet.has(m.id) || Boolean(m.bookmarked),
              })),
          ];
          return merged;
        }
      } catch {
        // Ignore corrupt delta
      }
    }

    return baseModels;
  } catch {
    return [];
  }
}

export async function saveCatalogModels(
  models: CatalogModel[],
  isLocalDev: boolean,
): Promise<{ ok: boolean; mode: StorageMode; error?: string }> {
  const payload: CatalogModelsFile = {
    version: 3,
    updatedAt: new Date().toISOString(),
    models,
  };

  if (isLocalDev) {
    try {
      const res = await fetch('/api/catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const errBody = (await res.json().catch(() => ({}))) as { error?: string };
        return {
          ok: false,
          mode: 'local-dev',
          error: errBody.error || `HTTP ${res.status}`,
        };
      }
      return { ok: true, mode: 'local-dev' };
    } catch (err) {
      return {
        ok: false,
        mode: 'local-dev',
        error: err instanceof Error ? err.message : 'Lỗi ghi catalog-models.json',
      };
    }
  }

  try {
    const delta: CatalogLocalDelta = {
      added: models.filter((m) => m.userAdded),
      bookmarkedIds: models.filter((m) => m.bookmarked).map((m) => m.id),
    };
    localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(delta));
    return { ok: true, mode: 'static-localstorage' };
  } catch (err) {
    return {
      ok: false,
      mode: 'static-readonly',
      error:
        err instanceof Error
          ? err.message
          : 'Không thể lưu thay đổi catalog vào localStorage',
    };
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Không đọc được nội dung file'));
      }
    };
    reader.onerror = () => reject(new Error('Lỗi đọc file'));
    reader.readAsDataURL(file);
  });
}

export async function uploadAsset(
  file: File,
  isLocalDev: boolean,
): Promise<{ path: string; warning?: string }> {
  const dataUrl = await readFileAsDataUrl(file);

  if (isLocalDev) {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        filename: file.name,
        dataUrl,
      }),
    });
    if (!res.ok) {
      const errBody = (await res.json().catch(() => ({}))) as { error?: string };
      throw new Error(errBody.error || `Upload thất bại (${res.status})`);
    }
    const json = (await res.json()) as { path: string };
    return { path: json.path };
  }

  const warning =
    file.size > 2 * 1024 * 1024
      ? 'File lớn hơn 2MB ở chế độ tĩnh — localStorage có thể nhanh đầy. Nên nén ảnh hoặc chạy local dev.'
      : undefined;
  return { path: dataUrl, warning };
}

function stripHtml(raw: string | undefined): string {
  if (!raw) return '';
  return raw
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

const EXCLUDE_WIKI_PATTERN =
  /logo|icon|symbol|flag|map|portrait|headquarters|factory|building|diagram|schematic|chart|drawing|svg|vector/i;

export async function searchWikimediaCommons(
  query: string,
  limit = 12,
): Promise<WikiImageCandidate[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const params = new URLSearchParams({
    action: 'query',
    generator: 'search',
    gsrsearch: `${trimmed} filetype:bitmap`,
    gsrnamespace: '6',
    gsrlimit: String(Math.min(limit * 2, 24)),
    prop: 'imageinfo',
    iiprop: 'url|size|mime|extmetadata',
    iiurlwidth: '640',
    origin: '*',
    format: 'json',
  });

  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
  if (!res.ok) {
    throw new Error(`Wikimedia Commons trả lỗi HTTP ${res.status}`);
  }

  const json = (await res.json()) as {
    query?: {
      pages?: Record<
        string,
        {
          title?: string;
          index?: number;
          imageinfo?: Array<{
            thumburl?: string;
            url?: string;
            descriptionurl?: string;
            mime?: string;
            width?: number;
            height?: number;
            extmetadata?: {
              LicenseShortName?: { value?: string };
              Artist?: { value?: string };
            };
          }>;
        }
      >;
    };
  };

  const pages = Object.values(json.query?.pages || {});
  pages.sort((a, b) => (a.index || 999) - (b.index || 999));

  const results: WikiImageCandidate[] = [];
  for (const page of pages) {
    const title = page.title || '';
    const info = page.imageinfo?.[0];
    if (!info || !info.mime) continue;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(info.mime)) continue;
    if ((info.width || 0) < 300 || (info.height || 0) < 200) continue;
    if (EXCLUDE_WIKI_PATTERN.test(title)) continue;
    const thumbUrl = info.thumburl || info.url;
    if (!thumbUrl) continue;

    results.push({
      title: title.replace(/^File:/, ''),
      thumbUrl,
      fullUrl: info.url || thumbUrl,
      descriptionUrl: info.descriptionurl || '',
      license:
        stripHtml(info.extmetadata?.LicenseShortName?.value) || 'Open License',
      author: stripHtml(info.extmetadata?.Artist?.value) || 'Wikimedia Commons',
      width: info.width || 0,
      height: info.height || 0,
    });
    if (results.length >= limit) break;
  }

  return results;
}

export async function saveWikiImageAsset(
  thumbUrl: string,
  suggestedName: string,
  isLocalDev: boolean,
): Promise<string> {
  if (!isLocalDev) {
    return thumbUrl;
  }
  const res = await fetch('/api/fetch-image', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url: thumbUrl, filename: suggestedName }),
  });
  if (!res.ok) {
    const errBody = (await res.json().catch(() => ({}))) as { error?: string };
    throw new Error(errBody.error || `Không thể tải ảnh về máy (${res.status})`);
  }
  const json = (await res.json()) as { path: string };
  return json.path;
}

export function exportGalleryJson(data: GalleryData, catalogModels?: CatalogModel[]): void {
  const bundle = {
    version: 3,
    exportedAt: new Date().toISOString(),
    brands: data.brands || [],
    devices: data.devices || [],
    panels: data.panels || [],
    glossary: data.glossary || [],
    catalogModels: Array.isArray(catalogModels) ? catalogModels : [],
  };
  const json = JSON.stringify(bundle, null, 2);
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'autobase-backup.json';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
