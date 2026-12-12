import crypto from 'node:crypto';
import { read } from './store.js';

const SECRET = () => {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new Error('SESSION_SECRET is not set');
  return s;
};
const b64 = b => Buffer.from(b).toString('base64url');
const COOKIE = 'wk_session';
const DAYS = 7;
// Secure cookies need HTTPS. Set COOKIE_SECURE=false only for local http:// testing.
const SECURE = process.env.COOKIE_SECURE === 'false' ? '' : ' Secure;';

export function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(pw, salt, 64).toString('hex');
  return { salt, hash };
}
export function checkPassword(pw, user) {
  if (!user || !user.salt || !user.hash) return false;
  const a = crypto.scryptSync(String(pw), user.salt, 64);
  const b = Buffer.from(user.hash, 'hex');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
export function validPassword(pw) { return typeof pw === 'string' && pw.length >= 8 && pw.length <= 200; }
export function cleanId(id) { return String(id || '').trim().toLowerCase(); }
export function validId(id) { return /^[a-z0-9._-]{3,32}$/.test(id); }

function sign(payload) {
  const body = b64(JSON.stringify(payload));
  const sig = crypto.createHmac('sha256', SECRET()).update(body).digest('base64url');
  return body + '.' + sig;
}
function unsign(token) {
  const [body, sig] = String(token || '').split('.');
  if (!body || !sig) return null;
  const want = crypto.createHmac('sha256', SECRET()).update(body).digest('base64url');
  if (want.length !== sig.length || !crypto.timingSafeEqual(Buffer.from(want), Buffer.from(sig))) return null;
  try { const p = JSON.parse(Buffer.from(body, 'base64url').toString()); return p.exp > Date.now() ? p : null; } catch { return null; }
}
function cookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('='); if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}
export function setSession(res, user) {
  const token = sign({ u: user.id, v: user.ver || 1, exp: Date.now() + DAYS * 864e5 });
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly;${SECURE} SameSite=Lax; Max-Age=${DAYS * 86400}`);
}
export function clearSession(res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly;${SECURE} SameSite=Lax; Max-Age=0`);
}
export const publicUser = u => ({ id: u.id, name: u.name || u.id, role: u.role, active: u.active !== false, lastLogin: u.lastLogin || null, created: u.created || null });

// Returns the signed-in user, or sends 401 and returns null.
export async function requireUser(req, res, roles) {
  const p = unsign(cookies(req)[COOKIE]);
  if (!p) { res.status(401).json({ error: 'Please sign in.' }); return null; }
  const { data: users } = await read('users');
  const u = users && users[p.u];
  if (!u || u.active === false || (u.ver || 1) !== p.v) { clearSession(res); res.status(401).json({ error: 'Please sign in again.' }); return null; }
  if (roles && !roles.includes(u.role)) { res.status(403).json({ error: 'You do not have permission for this.' }); return null; }
  return u;
}
export function sameOrigin(req, res) {
  if (req.method === 'GET') return true;
  const origin = req.headers.origin;
  if (origin && new URL(origin).host !== req.headers.host) { res.status(403).json({ error: 'Bad origin.' }); return false; }
  return true;
}
