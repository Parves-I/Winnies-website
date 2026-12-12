// Node.js server: serves the front end from public/ and the API handlers in api/ backed by MySQL.
import dotenv from 'dotenv';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ensureSchema } from './lib/db.js';

const here = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(here, '.env') });
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', true);

app.use((req, res, next) => {
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'same-origin');
  next();
});

// JSON bodies only; /api/upload reads its raw octet-stream body itself.
app.use('/api', express.json({ limit: '1mb' }), (req, res, next) => { res.setHeader('Cache-Control', 'no-store'); next(); });

const ROUTES = ['data', 'file', 'login', 'logout', 'me', 'password', 'save', 'upload', 'users'];
for (const name of ROUTES) {
  const { default: handler } = await import(`./api/${name}.js`);
  app.all(`/api/${name}`, (req, res) => handler(req, res));
}
app.all('/api/*', (req, res) => res.status(404).json({ error: 'Not found.' }));

app.use(express.static(path.join(here, 'public'), { extensions: ['html'] }));

const port = Number(process.env.PORT || 3000);
try {
  await ensureSchema();
  console.log(`MySQL ready: ${process.env.DB_USER || 'root'}@${process.env.DB_HOST || '127.0.0.1'}/${process.env.DB_NAME || 'winnies'}`);
} catch (e) {
  console.error('Could not reach MySQL:', e.message);
}
app.listen(port, () => console.log(`Winnies Kitchen running at http://localhost:${port}`))
  .on('error', e => {
    if (e.code === 'EADDRINUSE') console.error(`Port ${port} is already in use: the app is probably already running in another window. Close it, or set a different PORT in server/.env.`);
    else console.error(e);
    process.exit(1);
  });
