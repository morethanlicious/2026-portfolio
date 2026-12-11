const REDIS_KEY = 'rangga_portfolio_cms_v2';
const DEFAULT_PASSCODE = 'rangga2026';

interface RedisConfig {
  url: string;
  token: string;
}

export function getRedisConfig(): RedisConfig | null {
  const url =
    process.env.KV_REST_API_URL ||
    process.env.UPSTASH_REDIS_REST_URL ||
    '';
  const token =
    process.env.KV_REST_API_TOKEN ||
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    '';

  if (!url || !token) return null;
  return { url: url.replace(/\/+$/, ''), token };
}

export function getBlobToken(): string {
  return process.env.BLOB_READ_WRITE_TOKEN || '';
}

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

export async function readPortfolioState(): Promise<{
  configured: boolean;
  data: Record<string, unknown> | null;
}> {
  const redis = getRedisConfig();
  if (!redis) {
    return { configured: false, data: null };
  }

  const res = await fetch(`${redis.url}/get/${encodeURIComponent(REDIS_KEY)}`, {
    headers: {
      Authorization: `Bearer ${redis.token}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Redis GET failed with status ${res.status}`);
  }

  const payload = (await res.json()) as { result?: string | Record<string, unknown> | null };
  if (!payload.result) {
    return { configured: true, data: null };
  }

  if (typeof payload.result === 'string') {
    return {
      configured: true,
      data: JSON.parse(payload.result) as Record<string, unknown>,
    };
  }

  return { configured: true, data: payload.result };
}

export async function writePortfolioState(
  state: Record<string, unknown>
): Promise<{ configured: boolean }> {
  const redis = getRedisConfig();
  if (!redis) {
    return { configured: false };
  }

  const res = await fetch(`${redis.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${redis.token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(state),
  });

  if (!res.ok) {
    throw new Error(`Redis SET failed with status ${res.status}`);
  }

  return { configured: true };
}

export async function deletePortfolioState(): Promise<{ configured: boolean }> {
  const redis = getRedisConfig();
  if (!redis) {
    return { configured: false };
  }

  const res = await fetch(`${redis.url}/del/${encodeURIComponent(REDIS_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${redis.token}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Redis DEL failed with status ${res.status}`);
  }

  return { configured: true };
}

export async function verifyAdminPasscode(passcode: string | undefined): Promise<boolean> {
  if (!passcode) return false;

  const envPasscode = process.env.ADMIN_PASSCODE;
  if (envPasscode && passcode === envPasscode) {
    return true;
  }

  try {
    const { data } = await readPortfolioState();
    const storedPasscode =
      typeof data?.adminPasscode === 'string' && data.adminPasscode.trim()
        ? data.adminPasscode
        : DEFAULT_PASSCODE;
    return passcode === storedPasscode;
  } catch {
    return passcode === DEFAULT_PASSCODE;
  }
}

export function sanitizePublicState(
  state: Record<string, unknown> | null
): Record<string, unknown> | null {
  if (!state) return null;
  const { adminPasscode: _removed, ...rest } = state;
  return rest;
}
