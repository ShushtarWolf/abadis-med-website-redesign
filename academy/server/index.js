/**
 * Stub HTTP server for Liara — implement login JWT + application storage here.
 * Not used by the static v1 UI (see assets/js/auth.js prototype).
 */
const http = require('http');
const PORT = Number(process.env.PORT || 3000);

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: true, service: 'abadis-academy-api', mode: 'stub' }));
    return;
  }
  res.writeHead(501, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    error: 'Not implemented',
    hint: 'Wire POST /api/auth/login and POST /api/applications before production.',
  }));
});

server.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`Abadis Academy API stub listening on ${PORT}`);
});