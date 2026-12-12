import crypto from 'node:crypto';
import { read, write } from './store.js';
import SEED from './seed.js';

export const COLLS = ['ingredients', 'recipes', 'settings', 'vendors', 'packaging', 'trials', 'indents', 'stock', 'offers', 'licences'];

export async function snapshot(me) {
  let [i, r, s, v, p, t, n, k, o, l] = await Promise.all(COLLS.map(c => read(c)));
  if (!i.data && !r.data && !s.data) {           // first run: load the starter data
    await Promise.all([write('ingredients', SEED.ingredients), write('recipes', SEED.recipes), write('settings', SEED.settings)]);
    [i, r, s, v, p, t, n, k, o, l] = await Promise.all(COLLS.map(c => read(c)));
  }
  const rev = crypto.createHash('sha1').update([i, r, s, v, p, t, n, k, o, l].map(x => x.etag).join('|')).digest('hex').slice(0, 16);
  return { ingredients: i.data || {}, recipes: r.data || {}, settings: (s.data || {}).main || null, vendors: v.data || {}, packaging: p.data || {}, trials: t.data || {}, indents: n.data || {}, stock: k.data || {}, offers: me && me.role === 'admin' ? (o.data || {}) : {}, licences: l.data || {}, rev, me: me ? { id: me.id, name: me.name || me.id, role: me.role } : null };
}
