// GET: opens a stored licence document for any signed-in user. POST {key}: deletes it (admin/editor).
import { get, del } from '@vercel/blob';
import wrap from '../lib/wrap.js';
import { requireUser, sameOrigin } from '../lib/auth.js';

const KEY = /^docs\/[a-z0-9]+-[a-f0-9]{12}\.(pdf|jpg|png)$/;
const TYPE = { pdf: 'application/pdf', jpg: 'image/jpeg', png: 'image/png' };

async function handler(req, res) {
  if (req.method === 'POST') {
    if (!sameOrigin(req, res)) return;
    const u = await requireUser(req, res, ['admin', 'editor']); if (!u) return;
    const key = String((req.body || {}).key || '');
    if (!KEY.test(key)) return res.status(400).json({ error: 'Unknown file.' });
    await del('winnies/' + key).catch(() => {});
    return res.json({ ok: true });
  }
  const u = await requireUser(req, res); if (!u) return;
  const key = String(req.query.key || '');
  if (!KEY.test(key)) return res.status(400).json({ error: 'Unknown file.' });
  const r = await get('winnies/' + key, { access: 'private', useCache: false }).catch(() => null);
  if (!r || r.statusCode !== 200) return res.status(404).json({ error: 'That file is no longer stored.' });
  const buf = Buffer.from(await new Response(r.stream).arrayBuffer());
  const ext = key.split('.').pop(), name = String(req.query.name || 'document').replace(/[^\w .()-]+/g, '').slice(0, 80) || 'document';
  res.setHeader('Content-Type', TYPE[ext]);
  res.setHeader('Content-Disposition', `${req.query.dl ? 'attachment' : 'inline'}; filename="${name}.${ext}"`);
  res.setHeader('Cache-Control', 'private, no-store');
  res.end(buf);
}
export default wrap(handler);
