// Collection storage in MySQL. Each collection is an object keyed by record id;
// every record is one row of the `docs` table.
import { db, ensureSchema } from './db.js';

export class PreconditionFailedError extends Error {}

const parse = v => (typeof v === 'string' ? JSON.parse(v) : v);

async function rowsOf(conn, name) {
  const [rows] = await conn.query('SELECT id, data FROM docs WHERE collection = ?', [name]);
  const out = {};
  for (const r of rows) out[r.id] = parse(r.data);
  return out;
}

// Returns { data, etag }. data is null when the collection has never been written.
export async function read(name) {
  await ensureSchema();
  const p = db();
  const [[meta]] = await p.query('SELECT ver FROM coll_meta WHERE collection = ?', [name]);
  if (!meta) return { data: null, etag: null };
  return { data: await rowsOf(p, name), etag: String(meta.ver) };
}

// Writes rows that changed, deletes rows that are gone, and bumps the version, inside `conn`'s transaction.
async function save(conn, name, prev, next) {
  for (const id of Object.keys(prev)) {
    if (!(id in next)) await conn.query('DELETE FROM docs WHERE collection = ? AND id = ?', [name, id]);
  }
  for (const [id, rec] of Object.entries(next)) {
    const json = JSON.stringify(rec);
    if (id in prev && JSON.stringify(prev[id]) === json) continue;
    await conn.query(
      'INSERT INTO docs (collection, id, data) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE data = VALUES(data)',
      [name, id, json]);
  }
  await conn.query('UPDATE coll_meta SET ver = ver + 1 WHERE collection = ?', [name]);
  const [[m]] = await conn.query('SELECT ver FROM coll_meta WHERE collection = ?', [name]);
  return String(m.ver);
}

async function inTx(fn) {
  await ensureSchema();
  const conn = await db().getConnection();
  try {
    await conn.beginTransaction();
    const out = await fn(conn);
    await conn.commit();
    return out;
  } catch (e) {
    await conn.rollback().catch(() => {});
    throw e;
  } finally {
    conn.release();
  }
}

async function lock(conn, name) {
  await conn.query('INSERT IGNORE INTO coll_meta (collection, ver) VALUES (?, 0)', [name]);
  const [[m]] = await conn.query('SELECT ver FROM coll_meta WHERE collection = ? FOR UPDATE', [name]);
  return String(m.ver);
}

// Replaces the whole collection. With etag, refuses if someone else wrote first.
export async function write(name, data, etag) {
  return inTx(async conn => {
    const ver = await lock(conn, name);
    if (etag && etag !== ver) throw new PreconditionFailedError('precondition failed');
    return save(conn, name, await rowsOf(conn, name), data || {});
  });
}

// Read-modify-write under a row lock, so concurrent saves queue instead of clashing.
export async function update(name, fn, init = () => ({})) {
  return inTx(async conn => {
    await lock(conn, name);
    const prev = await rowsOf(conn, name);
    const start = Object.keys(prev).length ? structuredClone(prev) : init();
    const next = await fn(start);
    await save(conn, name, prev, next || {});
    return next;
  });
}
