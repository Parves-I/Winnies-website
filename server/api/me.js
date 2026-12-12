import wrap from '../lib/wrap.js';
import { requireUser, publicUser } from '../lib/auth.js';
async function handler(req, res) {
  const u = await requireUser(req, res); if (!u) return;
  res.json({ me: publicUser(u) });
}
export default wrap(handler);
