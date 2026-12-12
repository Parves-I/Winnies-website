import wrap from '../lib/wrap.js';
import { requireUser, hashPassword, validPassword, publicUser, cleanId, validId, sameOrigin } from '../lib/auth.js';
import { update, read } from '../lib/store.js';
const ROLES = ['admin', 'editor', 'viewer'];
const list = users => Object.values(users || {}).map(publicUser).sort((a, b) => a.id.localeCompare(b.id));

async function handler(req, res) {
  if (!sameOrigin(req, res)) return;
  const me = await requireUser(req, res, ['admin']); if (!me) return;
  if (req.method === 'GET') { const { data } = await read('users'); return res.json({ users: list(data) }); }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use GET or POST.' });
  const { action, user = {} } = req.body || {};
  const id = cleanId(user.id);
  let err = null;
  const users = await update('users', cur => {
    const admins = Object.values(cur).filter(x => x.role === 'admin' && x.active !== false);
    if (action === 'create') {
      if (!validId(id)) { err = 'Staff ID: 3–32 letters, numbers, dots, dashes.'; return cur; }
      if (cur[id]) { err = 'That staff ID is taken.'; return cur; }
      if (!ROLES.includes(user.role)) { err = 'Pick a role.'; return cur; }
      if (!validPassword(user.password)) { err = 'Password: at least 8 characters.'; return cur; }
      cur[id] = { id, name: String(user.name || id).slice(0, 60), role: user.role, active: true, ver: 1, created: new Date().toISOString(), createdBy: me.id, ...hashPassword(user.password) };
    } else if (action === 'update') {
      const x = cur[id]; if (!x) { err = 'No such user.'; return cur; }
      const role = user.role ?? x.role, active = user.active ?? (x.active !== false);
      if (!ROLES.includes(role)) { err = 'Pick a role.'; return cur; }
      if (x.role === 'admin' && (role !== 'admin' || !active) && admins.length <= 1) { err = 'Keep at least one active admin.'; return cur; }
      x.name = user.name != null ? String(user.name).slice(0, 60) : x.name;
      if (x.role !== role || (x.active !== false) !== active) x.ver = (x.ver || 1) + 1;
      x.role = role; x.active = active;
      if (user.password) {
        if (!validPassword(user.password)) { err = 'Password: at least 8 characters.'; return cur; }
        Object.assign(x, hashPassword(user.password)); x.ver = (x.ver || 1) + 1;
      }
    } else if (action === 'delete') {
      const x = cur[id]; if (!x) return cur;
      if (id === me.id) { err = 'You can’t delete yourself.'; return cur; }
      if (x.role === 'admin' && admins.length <= 1) { err = 'Keep at least one admin.'; return cur; }
      delete cur[id];
    } else err = 'Unknown action.';
    return cur;
  });
  if (err) return res.status(400).json({ error: err });
  res.json({ users: list(users) });
}
export default wrap(handler);
