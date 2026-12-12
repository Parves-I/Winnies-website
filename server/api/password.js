import wrap from '../lib/wrap.js';
import { requireUser, checkPassword, hashPassword, validPassword, setSession, sameOrigin } from '../lib/auth.js';
import { update } from '../lib/store.js';
async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!sameOrigin(req, res)) return;
  const u = await requireUser(req, res); if (!u) return;
  const { current, next } = req.body || {};
  if (!checkPassword(current, u)) return res.status(400).json({ error: 'Your current password is not right.' });
  if (!validPassword(next)) return res.status(400).json({ error: 'Use at least 8 characters.' });
  let saved;
  await update('users', cur => { const x = cur[u.id]; Object.assign(x, hashPassword(next), { ver: (x.ver || 1) + 1 }); saved = x; return cur; });
  setSession(res, saved);
  res.json({ ok: true });
}
export default wrap(handler);
