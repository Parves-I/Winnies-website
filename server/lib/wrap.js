// Turns unexpected errors into a friendly message instead of a crash page.
export default fn => async (req, res) => {
  try {
    return await fn(req, res);
  } catch (e) {
    console.error(e);
    if (!res.headersSent && /ECONNREFUSED|ER_ACCESS_DENIED|ER_BAD_DB_ERROR/.test(String(e && (e.code || e.message)))) {
      return res.status(503).json({ error: 'The database isn’t reachable. Check the DB_* settings in the server’s .env file.' });
    }
    if (!res.headersSent) res.status(500).json({ error: 'Something went wrong on our side. Try again in a moment.' });
  }
};
