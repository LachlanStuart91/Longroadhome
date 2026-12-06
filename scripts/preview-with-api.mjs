import { createServer } from 'node:http';
import { Readable } from 'node:stream';
import api from '../api/fundraising.js';
import journal from '../api/latest-episode.js';

const port = Number(process.env.PREVIEW_API_PORT ?? 4322);
const astroPort = Number(process.env.PREVIEW_ASTRO_PORT ?? 4321);

// Run alongside Astro preview to check the production function locally.
// Bound to loopback only. No authentication or donor data is involved.
createServer(async (req, res) => {
  try {
    const path = req.url ?? '/';
    const url = new URL(path, `http://127.0.0.1:${port}`);
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      res.end();
      return;
    }
    const handler = { '/api/fundraising': api, '/api/latest-episode': journal }[url.pathname];
    const response = handler
      ? await handler.fetch(new Request(url, { method: req.method }))
      : await fetch(`http://127.0.0.1:${astroPort}${url.pathname}${url.search}`, { method: req.method, redirect: 'manual' });
    const headers = Object.fromEntries(response.headers);
    // Node fetch decodes compressed upstream bodies before exposing the stream.
    delete headers['content-encoding'];
    delete headers['content-length'];
    res.writeHead(response.status, headers);
    if (response.body) Readable.fromWeb(response.body).pipe(res);
    else res.end();
  } catch {
    res.writeHead(502);
    res.end(`Preview unavailable. Start Astro preview on port ${astroPort}.`);
  }
}).listen(port, '127.0.0.1', () => console.log(`Site and campaign APIs: http://127.0.0.1:${port}`));
