// Cloudflare Worker: lets the Atlas web app read Oura data from the browser.
// It only forwards read-only requests to Oura's /v2/usercollection/ endpoints,
// only for the sites listed below, and stores nothing.
const ORIGINS = ['https://aj19099-creator.github.io', 'http://localhost:8765'];

export default {
  async fetch(req) {
    const origin = req.headers.get('Origin') || '';
    const allowed = ORIGINS.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': allowed ? origin : ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const url = new URL(req.url);
    if (req.method !== 'GET' || !allowed || !url.pathname.startsWith('/v2/usercollection/'))
      return new Response('Not allowed', { status: 403, headers: cors });

    const r = await fetch('https://api.ouraring.com' + url.pathname + url.search, {
      headers: { Authorization: req.headers.get('Authorization') || '' },
    });
    return new Response(r.body, {
      status: r.status,
      headers: { ...cors, 'Content-Type': r.headers.get('Content-Type') || 'application/json' },
    });
  },
};
