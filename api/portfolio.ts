import {
  deletePortfolioState,
  getBlobToken,
  readPortfolioState,
  sanitizePublicState,
  verifyAdminPasscode,
  writePortfolioState,
} from './_lib/storage.js';

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
  setHeader: (name: string, value: string) => void;
}

function getHeader(req: ApiRequest, name: string): string | undefined {
  const val = req.headers[name.toLowerCase()];
  return Array.isArray(val) ? val[0] : val;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  try {
    if (req.method === 'GET') {
      const { configured, data } = await readPortfolioState();
      return res.status(200).json({
        configured,
        blobConfigured: Boolean(getBlobToken()),
        data: sanitizePublicState(data),
      });
    }

    const passcode = getHeader(req, 'x-admin-passcode');
    const authorized = await verifyAdminPasscode(passcode);
    if (!authorized) {
      return res.status(401).json({ error: 'Unauthorized: invalid admin passcode' });
    }

    if (req.method === 'PUT') {
      const body =
        typeof req.body === 'string'
          ? (JSON.parse(req.body) as Record<string, unknown>)
          : (req.body as Record<string, unknown> | undefined);

      if (!body || typeof body !== 'object') {
        return res.status(400).json({ error: 'Invalid portfolio payload' });
      }

      const { configured } = await writePortfolioState(body);
      if (!configured) {
        return res.status(503).json({
          configured: false,
          error: 'Database not configured. Add Upstash Redis in Vercel Storage.',
        });
      }

      return res.status(200).json({ ok: true, configured: true });
    }

    if (req.method === 'DELETE') {
      const { configured } = await deletePortfolioState();
      if (!configured) {
        return res.status(503).json({
          configured: false,
          error: 'Database not configured.',
        });
      }
      return res.status(200).json({ ok: true, configured: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Internal server error';
    return res.status(500).json({ error: message });
  }
}
