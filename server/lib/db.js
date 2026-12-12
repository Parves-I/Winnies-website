// MySQL connection pool and schema. Settings come from environment variables (see .env.example).
import mysql from 'mysql2/promise';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

let pool = null;
let ready = null;

export function db() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || '127.0.0.1',
      port: Number(process.env.DB_PORT || 3306),
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'winnies',
      charset: 'utf8mb4',
      connectionLimit: Number(process.env.DB_POOL || 10),
      waitForConnections: true,
    });
  }
  return pool;
}

// On a brand-new database, loads db/winnies-data.json (the data export) if it is present.
async function importExportIfEmpty(p) {
  const [[{ n }]] = await p.query('SELECT COUNT(*) AS n FROM docs');
  if (n > 0) return;
  const file = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'db', 'winnies-data.json');
  if (!fs.existsSync(file)) return;
  const { collections = {} } = JSON.parse(fs.readFileSync(file, 'utf8'));
  let count = 0;
  for (const [coll, list] of Object.entries(collections)) {
    for (const { id, ...data } of list || []) {
      await p.query('INSERT IGNORE INTO docs (collection, id, data) VALUES (?, ?, ?)', [coll, id, JSON.stringify(data)]);
      count++;
    }
  }
  console.log(`Imported ${count} records from db/winnies-data.json`);
}

// Creates the tables if they are missing. Safe to run on every start.
export function ensureSchema() {
  if (!ready) {
    ready = (async () => {
      const p = db();
      // Same layout as the data export: one row per record, grouped by collection.
      await p.query(`CREATE TABLE IF NOT EXISTS docs (
        collection VARCHAR(40) NOT NULL,
        id VARCHAR(80) NOT NULL,
        data JSON NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        PRIMARY KEY (collection, id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
      // One version number per collection: used for the change check and for locking saves.
      await p.query(`CREATE TABLE IF NOT EXISTS coll_meta (
        collection VARCHAR(40) NOT NULL PRIMARY KEY,
        ver INT UNSIGNED NOT NULL DEFAULT 0
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
      // Uploaded licence documents.
      await p.query(`CREATE TABLE IF NOT EXISTS files (
        \`key\` VARCHAR(120) NOT NULL PRIMARY KEY,
        type VARCHAR(60) NOT NULL,
        size INT UNSIGNED NOT NULL,
        data LONGBLOB NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
      await importExportIfEmpty(p);
      // Collections imported from an export have rows but no version yet.
      await p.query(`INSERT IGNORE INTO coll_meta (collection, ver) SELECT DISTINCT collection, 1 FROM docs`);
    })().catch(e => { ready = null; throw e; });
  }
  return ready;
}
