import { getBlobToken, verifyAdminPasscode } from './_lib/storage.js';

interface ApiRequest {
  method?: string;
  headers: Record<string, string | string[] | undefined>;
  body?: unknown;
}

interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
}

function getHeader(req: ApiRequest, name: string): string | undefined {
  const val = req.headers[name.toLowerCase()];
  return Array.isArray(val) ? val[0] : val;
}

function sanitizeFilename(name: string): string {
  const cleaned = name.replace(/[^a-zA-Z0-9._-]/g, '-').replace(/-+/g, '-');
  return cleaned || `upload-${Date.now()}.webp`;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const passcode = getHeader(req, 'x-admin-passcode');
    const authorized = await verifyAdminPasscode(passcode);
    if (!authorized) {
      return res.status(401).json({ error: 'Unauthorized: invalid admin passcode' });
    }

    const body =
      typeof req.body === 'string'
        ? (JSON.parse(req.body) as {
            filename?: string;
            contentType?: string;
            dataUrl?: string;
          })
        : (req.body as
            | {
                filename?: string;
                contentType?: string;
                dataUrl?: string;
              }
            | undefined);

    if (!body?.dataUrl || typeof body.dataUrl !== 'string') {
      return res.status(400).json({ error: 'Missing image dataUrl' });
    }

    const blobToken = getBlobToken();
    if (!blobToken) {
      return res.status(200).json({
        configured: false,
        url: body.dataUrl,
        storage: 'inline-fallback',
      });
    }

    const match = body.dataUrl.match(/^data:([^;]+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ error: 'Invalid base64 data URL' });
    }

    const mimeType = body.contentType || match[1] || 'image/webp';
    const buffer = Buffer.from(match[2], 'base64');
    const safeName = sanitizeFilename(body.filename || 'image.webp');
    const pathname = `portfolio/${Date.now()}-${safeName}`;

    const blobRes = await fetch(`https://blob.vercel-storage.com/${pathname}`, {
      method: 'PUT',
      headers: {
        Authorization: `Bearer ${blobToken}`,
        'x-api-version': '7',
        'x-add-random-suffix': 'true',
        'Content-Type': mimeType,
      },
      body: buffer,
    });

    if (!blobRes.ok) {
      const text = await blobRes.text();
      return res.status(502).json({
        error: `Vercel Blob upload failed (${blobRes.status}): ${text}`,
      });
    }

    const blobData = (await blobRes.json()) as { url?: string };
    if (!blobData.url) {
      return res.status(502).json({ error: 'Vercel Blob did not return a URL' });
    }

    return res.status(200).json({
      configured: true,
      url: blobData.url,
      storage: 'vercel-blob',
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Upload failed';
    return res.status(500).json({ error: message });
  }
}
