import wrap from '../lib/wrap.js';
import { requireUser, sameOrigin } from '../lib/auth.js';
import { update } from '../lib/store.js';
import { snapshot, COLLS } from '../lib/data.js';

async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!sameOrigin(req, res)) return;
  const { coll, id, data, op } = req.body || {};
  if (!COLLS.includes(coll)) return res.status(400).json({ error: 'Unknown list.' });
  const roles = coll === 'settings' || coll === 'offers' ? ['admin'] : ['admin', 'editor'];   // offer letters hold salaries: admins only
  const u = await requireUser(req, res, roles); if (!u) return;
  if (!/^[A-Za-z0-9_.:-]{1,80}$/.test(String(id || ''))) return res.status(400).json({ error: 'Bad id.' });
  if (op !== 'delete' && (typeof data !== 'object' || !data || Array.isArray(data))) return res.status(400).json({ error: 'Nothing to save.' });
  if (JSON.stringify(data || {}).length > 200000) return res.status(413).json({ error: 'That is too large to save.' });
  if (coll === 'settings' && op === 'delete') return res.status(400).json({ error: 'Settings cannot be deleted.' });
  await update(coll, cur => {
    if (op === 'delete') delete cur[id];
    else cur[id] = { ...data, updatedBy: u.name || u.id, updatedAt: new Date().toISOString() };
    return cur;
  });
  res.json(await snapshot(u));
}
export default wrap(handler);
