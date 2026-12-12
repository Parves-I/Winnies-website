# Winnies Kitchen Costing

Kitchen costing and back-office app for Winnies Comfort Dessert Bar.

## What it does

- **Recipes:**
  - food cost per unit with a price buffer
  - overhead breakdown
  - Dine-in, Takeaway, B2B and Swiggy prices with ROI and a cost split
  - B2B bulk-discount tiers
  - SOPs
  - menu card PDFs
- **Recipe book:** trial recipes with versions, status and star-rated feedback.
- **Ingredients and Packaging:** price lists; changing a price re-costs every recipe that uses it.
- **Stock & indent:**
  - material indent forms with a PDF in the indent-form layout
  - daily kitchen stock counts
  - cumulative opening and closing stock
- **Vendors:** supplier contacts with click-to-call.
- **Offer letters (admin only):** job and internship offer letters with a live preview and a PDF on the Winnies letterhead.
- **Licences:** licence register with document uploads, expiry tracking, renewal contacts and a reminder bar 15 days before expiry.
- **Team:** staff logins with roles: admin, editor, viewer.

## Repository layout

| Path | What it is |
|---|---|
| `src/app.html` | The single source of the whole front end (UI, maths, PDFs). Edit this. |
| `src/build.py` | Builds both versions from `src/app.html`. |
| `brand/svg/` | Brand artwork (logo, illustrations), embedded into the build. |
| `server/public/` | Hosted front end produced by the build: `index.html`, `app.css`, `app.js`, `assets.js`. |
| `server/api/`, `server/lib/` | Server: sign-in, sessions, saving data, file uploads. Currently written as Vercel functions using Vercel Blob storage. |
| `dist/claude.html` | Single-file version that runs as a Claude artifact, with its own separate data. |
| `docs/conversation-record.md` | Record of how the app was specified and built. |

## Building

```bash
python3 src/build.py
```

This rewrites `dist/claude.html` and the files in `server/public/`.

## Running locally (Node.js + MySQL)

The server in `server/` runs on Express and stores everything in MySQL (`docs` table for all lists, `coll_meta` for change tracking, `files` for licence uploads). Tables are created on start.

```bash
mysql -uroot -p -e "CREATE DATABASE winnies CHARACTER SET utf8mb4"
mysql -uroot -p --default-character-set=utf8mb4 winnies < server/db/winnies-data.sql
cd server
cp .env.example .env   # fill in DB_PASSWORD, SESSION_SECRET, ADMIN_PASSWORD; COOKIE_SECURE=false for http://localhost
npm install
npm start              # http://localhost:3000
```

Sign in with `ADMIN_ID` / `ADMIN_PASSWORD` from `.env` the first time; after that the admin is stored hashed in MySQL.

## Configuration (server)

| Variable | Purpose |
|---|---|
| `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME` | MySQL connection. |
| `PORT` | HTTP port (default 3000). |
| `COOKIE_SECURE` | `false` only for local http testing. |

The older Vercel settings follow.

Set these environment variables on the host. They are never stored in this repository.

| Variable | Purpose |
|---|---|
| `SESSION_SECRET` | At least 32 random characters, used to sign login cookies. |
| `ADMIN_ID` | Staff ID of the first admin. |
| `ADMIN_PASSWORD` | Password for the first sign-in only. After that, passwords are stored hashed in the app's data. |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob storage access, set automatically when a store is connected. |

## Status (December 2026)

- **Current host:** Vercel project `winnies-costing`, live at https://winnies-costing.vercel.app.
- **Problem:** its Blob store is paused because the Hobby plan's monthly operation limit was reached.
- **Planned:** move hosting to Hostinger at `winnies.monkcreatives.com`, with a Node.js server and a MySQL database, and reduce how often the app checks the server for updates.
