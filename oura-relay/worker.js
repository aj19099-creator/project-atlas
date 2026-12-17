// Cloudflare Worker: lets the Atlas web app read Oura data from the browser.
// It only forwards read-only requests to Oura's /v2/usercollection/ endpoints,
// only for the sites listed below. /sync/<code> stores one Atlas backup per private
// sync code in a KV namespace bound as ATLAS.
const ORIGINS = ['https://aj19099-creator.github.io', 'http://localhost:8765'];

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const allowed = ORIGINS.includes(origin);
    const cors = {
      'Access-Control-Allow-Origin': allowed ? origin : ORIGINS[0],
      'Access-Control-Allow-Methods': 'GET, PUT, OPTIONS',
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Vary': 'Origin',
    };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });

    const url = new URL(req.url);
    if (url.pathname.startsWith('/sync/')) {
      const key = url.pathname.slice(6);
      if (!allowed || !/^[A-Za-z0-9_-]{20,64}$/.test(key)) return new Response('Not allowed', { status: 403, headers: cors });
      if (req.method === 'GET') return new Response((await env.ATLAS.get(key)) || 'null', { headers: { ...cors, 'Content-Type': 'application/json' } });
      if (req.method === 'PUT') {
        const body = await req.text();
        if (body.length > 2e6) return new Response('Too large', { status: 413, headers: cors });
        await env.ATLAS.put(key, body);
        return new Response('ok', { headers: cors });
      }
    }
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
