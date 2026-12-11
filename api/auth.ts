import { verifyAdminPasscode } from './_lib/storage.js';

interface ApiRequest {
  method?: string;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as { passcode?: string })
        : (req.body as { passcode?: string } | undefined);

    const valid = await verifyAdminPasscode(body?.passcode);
    if (!valid) {
      return res.status(401).json({ ok: false, error: 'Passcode salah' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Auth check failed';
    return res.status(500).json({ ok: false, error: message });
  }
}
