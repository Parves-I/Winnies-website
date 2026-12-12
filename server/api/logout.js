import wrap from '../lib/wrap.js';
import { clearSession } from '../lib/auth.js';
function handler(req, res) { clearSession(res); res.json({ ok: true }); }
export default wrap(handler);
