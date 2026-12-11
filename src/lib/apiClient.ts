import { PortfolioCMSState } from '../types/cms';

const PASSCODE_SESSION_KEY = 'rangga_admin_passcode';

export type BackendSyncStatus =
  | 'idle'
  | 'loading'
  | 'synced'
  | 'saving'
  | 'local-only'
  | 'error';

export function getSessionPasscode(): string {
  try {
    return sessionStorage.getItem(PASSCODE_SESSION_KEY) || '';
  } catch {
    return '';
  }
}

export function setSessionPasscode(passcode: string): void {
  try {
    sessionStorage.setItem(PASSCODE_SESSION_KEY, passcode);
  } catch {
    // ignore storage errors
  }
}

export function clearSessionPasscode(): void {
  try {
    sessionStorage.removeItem(PASSCODE_SESSION_KEY);
  } catch {
    // ignore
  }
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Failed to read file'));
      }
    };
    reader.onerror = () => reject(reader.error || new Error('FileReader error'));
    reader.readAsDataURL(file);
  });
}

export async function compressImageFile(
  file: File,
  maxDimension = 1400,
  quality = 0.84
): Promise<{ dataUrl: string; contentType: string; filename: string }> {
  const rawDataUrl = await readFileAsDataUrl(file);

  // Keep SVG or tiny images untouched
  if (file.type === 'image/svg+xml' || file.size < 180 * 1024) {
    return {
      dataUrl: rawDataUrl,
      contentType: file.type || 'image/png',
      filename: file.name,
    };
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const { width, height } = img;
      const scale = Math.min(1, maxDimension / Math.max(width, height));
      const targetW = Math.max(1, Math.round(width * scale));
      const targetH = Math.max(1, Math.round(height * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve({
          dataUrl: rawDataUrl,
          contentType: file.type || 'image/png',
          filename: file.name,
        });
        return;
      }

      ctx.drawImage(img, 0, 0, targetW, targetH);
      const outputType = 'image/webp';
      const compressed = canvas.toDataURL(outputType, quality);
      const baseName = file.name.replace(/\.[^.]+$/, '') || 'image';

      resolve({
        dataUrl: compressed,
        contentType: outputType,
        filename: `${baseName}.webp`,
      });
    };
    img.onerror = () => {
      resolve({
        dataUrl: rawDataUrl,
        contentType: file.type || 'image/png',
        filename: file.name,
      });
    };
    img.src = rawDataUrl;
  });
}

export async function uploadImageAsset(file: File): Promise<{
  url: string;
  storage: 'vercel-blob' | 'inline-fallback' | 'local-fallback';
}> {
  const compressed = await compressImageFile(file);
  const passcode = getSessionPasscode();

  try {
    const res = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': passcode,
      },
      body: JSON.stringify({
        filename: compressed.filename,
        contentType: compressed.contentType,
        dataUrl: compressed.dataUrl,
      }),
    });

    if (!res.ok) {
      return { url: compressed.dataUrl, storage: 'local-fallback' };
    }

    const json = (await res.json()) as {
      url?: string;
      storage?: 'vercel-blob' | 'inline-fallback';
    };

    if (json.url) {
      return {
        url: json.url,
        storage: json.storage || 'inline-fallback',
      };
    }
  } catch {
    // Offline or running plain `vite dev` without serverless API
  }

  return { url: compressed.dataUrl, storage: 'local-fallback' };
}

export async function fetchRemotePortfolio(): Promise<{
  reachable: boolean;
  configured: boolean;
  blobConfigured: boolean;
  data: Partial<PortfolioCMSState> | null;
}> {
  try {
    const res = await fetch('/api/portfolio', {
      method: 'GET',
      cache: 'no-store',
    });
    if (!res.ok) {
      return { reachable: false, configured: false, blobConfigured: false, data: null };
    }
    const json = (await res.json()) as {
      configured?: boolean;
      blobConfigured?: boolean;
      data?: Partial<PortfolioCMSState> | null;
    };
    return {
      reachable: true,
      configured: Boolean(json.configured),
      blobConfigured: Boolean(json.blobConfigured),
      data: json.data ?? null,
    };
  } catch {
    return { reachable: false, configured: false, blobConfigured: false, data: null };
  }
}

export async function saveRemotePortfolio(
  state: PortfolioCMSState
): Promise<{ ok: boolean; configured: boolean; error?: string }> {
  const passcode = getSessionPasscode() || state.adminPasscode;
  try {
    const res = await fetch('/api/portfolio', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-passcode': passcode,
      },
      body: JSON.stringify(state),
    });

    const json = (await res.json()) as { ok?: boolean; configured?: boolean; error?: string };
    if (!res.ok) {
      return {
        ok: false,
        configured: json.configured !== false,
        error: json.error || `HTTP ${res.status}`,
      };
    }
    return { ok: true, configured: true };
  } catch (err) {
    return {
      ok: false,
      configured: false,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}

export async function resetRemotePortfolio(
  passcodeOverride?: string
): Promise<{ ok: boolean }> {
  const passcode = passcodeOverride || getSessionPasscode();
  try {
    const res = await fetch('/api/portfolio', {
      method: 'DELETE',
      headers: {
        'x-admin-passcode': passcode,
      },
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}
