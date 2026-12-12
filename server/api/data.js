import wrap from '../lib/wrap.js';
import { requireUser } from '../lib/auth.js';
import { snapshot } from '../lib/data.js';
async function handler(req, res) {
  const u = await requireUser(req, res); if (!u) return;
  const snap = await snapshot(u);
  if (req.query.rev && req.query.rev === snap.rev) return res.json({ same: true, rev: snap.rev });
  res.json(snap);
}
export default wrap(handler);
