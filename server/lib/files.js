// Licence document storage in the MySQL `files` table.
import { db, ensureSchema } from './db.js';

export async function putFile(key, buf, type) {
  await ensureSchema();
  await db().query('INSERT INTO files (`key`, type, size, data) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE type = VALUES(type), size = VALUES(size), data = VALUES(data)',
    [key, type, buf.length, buf]);
}

export async function getFile(key) {
  await ensureSchema();
  const [[row]] = await db().query('SELECT type, data FROM files WHERE `key` = ?', [key]);
  return row || null;
}

export async function delFile(key) {
  await ensureSchema();
  await db().query('DELETE FROM files WHERE `key` = ?', [key]);
}
