import wrap from '../lib/wrap.js';
import { read, update } from '../lib/store.js';
import { checkPassword, hashPassword, setSession, publicUser, cleanId, sameOrigin } from '../lib/auth.js';
const wait = ms => new Promise(r => setTimeout(r, ms));

async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' });
  if (!sameOrigin(req, res)) return;
  const id = cleanId(req.body?.id), pw = String(req.body?.password || '');
  if (!id || !pw) return res.status(400).json({ error: 'Enter your staff ID and password.' });
  let { data: users } = await read('users');

  // First sign-in: the owner account comes from the project's environment variables.
  if (!users || !Object.keys(users).length) {
    const aid = cleanId(process.env.ADMIN_ID), apw = process.env.ADMIN_PASSWORD;
    if (aid && apw && id === aid && pw === apw) {
      const now = new Date().toISOString();
      users = await update('users', cur => {
        if (Object.keys(cur).length) return cur;
        return { [aid]: { id: aid, name: 'Owner', role: 'admin', active: true, ver: 1, created: now, ...hashPassword(apw) } };
      });
    }
  }
  const u = users && users[id];
  if (!u || u.active === false || !checkPassword(pw, u)) { await wait(700); return res.status(401).json({ error: 'That ID and password don’t match. Try again?' }); }
  const now = new Date().toISOString();
  await update('users', cur => { if (cur[id]) cur[id].lastLogin = now; return cur; }).catch(() => {});
  setSession(res, u);
  res.json({ ok: true, me: publicUser(u) });
}
export default wrap(handler);
