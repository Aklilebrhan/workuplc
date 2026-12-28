import { DEFAULT_LEADS, DEFAULT_SITE_CONTENT } from '../data/defaultSiteData';
import type { LeadInquiry, SiteContent } from '../types/siteData';

const DB_NAME = 'worku_plc_cms_db';
const DB_VERSION = 1;
const STORE_NAME = 'cms_state';
const CONTENT_KEY = 'site_content';
const LEADS_KEY = 'lead_inquiries';
const PASSCODE_STORAGE_KEY = 'worku_admin_passcode';
const AUTH_SESSION_KEY = 'worku_admin_authed';

export const DEFAULT_ADMIN_PASSCODE = 'worku2026';

function openCmsDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB not available'));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openCmsDb();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T | undefined) ?? null);
      req.onerror = () => reject(req.error ?? new Error('Failed to read IndexedDB'));
    });
  } catch {
    try {
      const raw = localStorage.getItem(`worku_cms_${key}`);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openCmsDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error ?? new Error('Failed to write IndexedDB'));
    });
  } catch {
    try {
      localStorage.setItem(`worku_cms_${key}`, JSON.stringify(value));
    } catch {
      // Storage quota exceeded on fallback
    }
  }
}

export function mergeWithDefaultContent(partial: Partial<SiteContent> | null): SiteContent {
  if (!partial) return structuredClone(DEFAULT_SITE_CONTENT);

  return {
    companyInfo: { ...DEFAULT_SITE_CONTENT.companyInfo, ...(partial.companyInfo ?? {}) },
    keyFigures: Array.isArray(partial.keyFigures)
      ? partial.keyFigures
      : structuredClone(DEFAULT_SITE_CONTENT.keyFigures),
    mainServices: Array.isArray(partial.mainServices)
      ? partial.mainServices
      : structuredClone(DEFAULT_SITE_CONTENT.mainServices),
    teamMembers: Array.isArray(partial.teamMembers)
      ? partial.teamMembers
      : structuredClone(DEFAULT_SITE_CONTENT.teamMembers),
    licenses: Array.isArray(partial.licenses)
      ? partial.licenses
      : structuredClone(DEFAULT_SITE_CONTENT.licenses),
    projects: Array.isArray(partial.projects)
      ? partial.projects
      : structuredClone(DEFAULT_SITE_CONTENT.projects),
    homePage: { ...DEFAULT_SITE_CONTENT.homePage, ...(partial.homePage ?? {}) },
    solarPage: { ...DEFAULT_SITE_CONTENT.solarPage, ...(partial.solarPage ?? {}) },
    waterPage: { ...DEFAULT_SITE_CONTENT.waterPage, ...(partial.waterPage ?? {}) },
    consultancyPage: {
      ...DEFAULT_SITE_CONTENT.consultancyPage,
      ...(partial.consultancyPage ?? {}),
    },
    supportPage: { ...DEFAULT_SITE_CONTENT.supportPage, ...(partial.supportPage ?? {}) },
    aboutPage: { ...DEFAULT_SITE_CONTENT.aboutPage, ...(partial.aboutPage ?? {}) },
    whoWeServePage: {
      ...DEFAULT_SITE_CONTENT.whoWeServePage,
      ...(partial.whoWeServePage ?? {}),
    },
    projectsPage: { ...DEFAULT_SITE_CONTENT.projectsPage, ...(partial.projectsPage ?? {}) },
    contactPage: { ...DEFAULT_SITE_CONTENT.contactPage, ...(partial.contactPage ?? {}) },
    ctaSection: { ...DEFAULT_SITE_CONTENT.ctaSection, ...(partial.ctaSection ?? {}) },
  };
}

export async function loadPersistedContent(): Promise<SiteContent> {
  const saved = await idbGet<Partial<SiteContent>>(CONTENT_KEY);
  return mergeWithDefaultContent(saved);
}

export async function savePersistedContent(content: SiteContent): Promise<void> {
  await idbSet(CONTENT_KEY, content);
}

export async function loadPersistedLeads(): Promise<LeadInquiry[]> {
  const saved = await idbGet<LeadInquiry[]>(LEADS_KEY);
  if (Array.isArray(saved)) return saved;
  return structuredClone(DEFAULT_LEADS);
}

export async function savePersistedLeads(leads: LeadInquiry[]): Promise<void> {
  await idbSet(LEADS_KEY, leads);
}

export function getAdminPasscode(): string {
  try {
    return localStorage.getItem(PASSCODE_STORAGE_KEY) || DEFAULT_ADMIN_PASSCODE;
  } catch {
    return DEFAULT_ADMIN_PASSCODE;
  }
}

export function setAdminPasscode(passcode: string): void {
  try {
    localStorage.setItem(PASSCODE_STORAGE_KEY, passcode);
  } catch {
    // ignore
  }
}

export function isAdminAuthenticated(): boolean {
  try {
    return sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(authed: boolean): void {
  try {
    if (authed) {
      sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
    } else {
      sessionStorage.removeItem(AUTH_SESSION_KEY);
    }
  } catch {
    // ignore
  }
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Converts large uploaded raster photos into reasonably sized Blobs (max 1600px)
 * so uploads stay fast while preserving crisp visual quality.
 */
export async function optimizeImageToBlob(
  file: File
): Promise<{ blob: Blob; contentType: string; ext: string }> {
  const defaultExt =
    file.name.split('.').pop()?.toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg';

  if (file.type === 'image/svg+xml' || file.size <= 350 * 1024) {
    return {
      blob: file,
      contentType: file.type || 'image/jpeg',
      ext: defaultExt,
    };
  }

  const dataUrl = await readFileAsDataUrl(file);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1600;
      let { width, height } = img;
      if (width <= maxDim && height <= maxDim) {
        resolve({ blob: file, contentType: file.type || 'image/jpeg', ext: defaultExt });
        return;
      }
      if (width >= height) {
        height = Math.round((height * maxDim) / width);
        width = maxDim;
      } else {
        width = Math.round((width * maxDim) / height);
        height = maxDim;
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve({ blob: file, contentType: file.type || 'image/jpeg', ext: defaultExt });
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const outputType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
      const ext = outputType === 'image/png' ? 'png' : 'jpg';
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve({ blob, contentType: outputType, ext });
          } else {
            resolve({ blob: file, contentType: file.type || 'image/jpeg', ext: defaultExt });
          }
        },
        outputType,
        0.86
      );
    };
    img.onerror = () =>
      resolve({ blob: file, contentType: file.type || 'image/jpeg', ext: defaultExt });
    img.src = dataUrl;
  });
}

/**
 * Converts large uploaded raster photos into reasonably sized data URLs (max 1600px)
 * for offline/local IndexedDB fallback mode.
 */
export async function optimizeImageFile(file: File): Promise<string> {
  const { blob } = await optimizeImageToBlob(file);
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error ?? new Error('Failed to read blob'));
    reader.readAsDataURL(blob);
  });
}
