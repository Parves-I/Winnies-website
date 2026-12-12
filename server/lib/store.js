import { get, head, put, BlobPreconditionFailedError, BlobNotFoundError } from '@vercel/blob';
const missing = e => e instanceof BlobNotFoundError || /does not exist|not found/i.test(String(e && e.message));
const path = n => `winnies/${n}.json`;

// lock=true: take the version tag from the Blob API (the same format put's ifMatch is checked
// against). The tag in the download's HTTP header can differ, which made every save clash.
// head() runs first, so the content read is at least as new as the tag; any later write makes
// the tag stale and the conditional put is refused and retried.
export async function read(name, lock = false) {
  let tag = null;
  if (lock === true) {   // strict: read is also passed to Array.map, which sends an index
    try { tag = (await head(path(name))).etag; }
    catch (e) { if (missing(e)) return { data: null, etag: null }; throw e; }
  }
  let r;
  try { r = await get(path(name), { access: 'private', useCache: false }); }
  catch (e) { if (missing(e)) return { data: null, etag: null }; throw e; }
  if (!r || r.statusCode !== 200) return { data: null, etag: null };
  const text = await new Response(r.stream).text();
  return { data: JSON.parse(text), etag: lock === true ? tag : r.blob.etag };
}

export async function write(name, data, etag) {
  const opts = { access: 'private', contentType: 'application/json', addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 };
  if (etag) opts.ifMatch = etag;
  const r = await put(path(name), JSON.stringify(data), opts);
  return r.etag;
}

// Read-modify-write with optimistic locking; retries when someone else wrote first.
export async function update(name, fn, init = () => ({})) {
  for (let i = 0; i < 5; i++) {
    const { data, etag } = await read(name, true);
    const next = await fn(data ?? init());
    try { await write(name, next, etag); return next; }
    catch (e) {
      const clash = e instanceof BlobPreconditionFailedError || /precondition/i.test(String(e && e.message));
      if (!clash || i === 4) throw e;
      await new Promise(r => setTimeout(r, 80 + Math.random() * 200));
    }
  }
}
