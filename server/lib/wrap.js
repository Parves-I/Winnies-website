// Turns unexpected errors into a friendly message instead of a crash page.
export default fn => async (req, res) => {
  try {
    if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
      return res.status(503).json({ error: 'Storage isn’t connected yet. In Vercel, add a private Blob store to this project, then redeploy.' });
    }
    return await fn(req, res);
  } catch (e) {
    console.error(e);
    if (!res.headersSent) res.status(500).json({ error: 'Something went wrong on our side. Try again in a moment.' });
  }
};
