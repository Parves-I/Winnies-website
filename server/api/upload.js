// Stores one licence document (PDF, JPG or PNG, up to 4 MB) in the private Blob store.
import crypto from 'node:crypto';
import { put } from '@vercel/blob';
import wrap from '../lib/wrap.js';
import { requireUser, sameOrigin } from '../lib/auth.js';

const MAX = 4 * 1024 * 1024;
const TYPES = [['pdf', 'application/pdf', b => b.subarray(0, 5).toString('latin1') === '%PDF-'],
  ['jpg', 'image/jpeg', b => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff],
  ['png', 'image/png', b => b.subarray(0, 4).toString('hex') === '89504e47']];

async function rawBody(req) {
  if (Buffer.isBuffer(req.body)) return req.body;
  const chunks = []; let n = 0;
  for await (const c of req) { n += c.length; if (n > MAX + 1) break; chunks.push(c); }
  return Buffer.concat(chunks);
}

async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!sameOrigin(req, res)) return;
  const u = await requireUser(req, res, ['admin', 'editor']); if (!u) return;
  const buf = await rawBody(req);
  if (!buf.length) return res.status(400).json({ error: 'The file is empty.' });
  if (buf.length > MAX) return res.status(413).json({ error: 'That file is over 4 MB. Compress the PDF or upload a smaller scan.' });
  const t = TYPES.find(([, , ok]) => ok(buf));
  if (!t) return res.status(415).json({ error: 'Upload a PDF, JPG or PNG file.' });
  const key = `docs/${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}.${t[0]}`;
  await put('winnies/' + key, buf, { access: 'private', contentType: t[1], addRandomSuffix: false });
  res.json({ key, size: buf.length, type: t[1] });
}
export default wrap(handler);
