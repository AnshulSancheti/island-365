// Islands are found by a hash of a token that only the owner's private link can produce.
// Lines arrive already encrypted. Plain text is accepted only for islands marked open (set by hand).
const START = Date.UTC(2027, 0, 1), DAY = 864e5;
const json = (v, status = 200) => new Response(JSON.stringify(v), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
const int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
// Limits count by network. One home or phone can use any IPv6 address that shares its first four groups, so those count as one.
function network(ip) {
  if (!ip.includes(':')) return ip;
  const [a, b] = ip.split('::').map(s => s ? s.split(':') : []);
  return (b ? [...a, ...Array(Math.max(0, 8 - a.length - b.length)).fill('0'), ...b] : a).slice(0, 4).join(':');
}

async function owner(req, env) {
  const token = /^Bearer ([\w-]{43})$/.exec(req.headers.get('authorization') || '')?.[1];
  if (!token) return {};
  const auth = hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token)));
  return { auth, row: await env.DB.prepare('SELECT id, start, open, name, slug FROM islands WHERE auth = ?').bind(auth).first() };
}

export default {
  async fetch(req, env) {
    try { return await route(req, env); } catch (e) { console.error(e); return json({ error: 'server' }, 500); }
  },
};

async function route(req, env) {
  const net = network(req.headers.get('cf-connecting-ip') || 'local');
  if (env.API && !(await env.API.limit({ key: net })).success) return json({ error: 'slow' }, 429);
  const url = new URL(req.url), path = url.pathname, now = env.DEV && req.headers.get('x-now') ? Date.parse(req.headers.get('x-now')) : Date.now();
  // "Today" anywhere on Earth, and the two days before it.
  const newest = Math.floor((now + 14 * 36e5 - START) / DAY), oldest = Math.floor((now - 12 * 36e5 - START) / DAY) - 2;

  const pub = /^\/api\/view\/([a-z0-9-]{3,24})$/.exec(path);
  if (pub && req.method === 'GET') {
    const row = await env.DB.prepare('SELECT id, start, open, name FROM islands WHERE id = ?1 OR slug = ?1').bind(pub[1]).first();
    if (!row) return json({ error: 'missing' }, 404);
    const { results } = await env.DB.prepare('SELECT day, kind, size, line FROM days WHERE island = ? ORDER BY day').bind(row.id).all();
    return json({ start: row.start, name: row.name, days: results.map(d => row.open && d.line ? d : { day: d.day, kind: d.kind, size: d.size }) });
  }

  if (path !== '/api/island' && path !== '/api/day') return json({ error: 'missing' }, 404);
  const { auth, row } = await owner(req, env);
  if (!auth) return json({ error: 'key' }, 401);

  if (path === '/api/island' && req.method === 'POST') {
    if (row) return json({ id: row.id, start: row.start });
    if (env.MAKE && !(await env.MAKE.limit({ key: net })).success) return json({ error: 'slow' }, 429);
    const { start } = await req.json().catch(() => ({}));
    if (!int(start, 0, 364) || (start > Math.max(0, newest)) || start < Math.max(0, oldest)) return json({ error: 'start' }, 400);
    const id = [...crypto.getRandomValues(new Uint8Array(9))].map(b => 'abcdefghjkmnpqrstuvwxyz23456789'[b % 31]).join('');
    await env.DB.prepare('INSERT INTO islands (id, auth, start, made) VALUES (?, ?, ?, ?)').bind(id, auth, start, now).run();
    return json({ id, start }, 201);
  }
  if (!row) return json({ error: 'missing' }, 404);

  if (path === '/api/island' && req.method === 'GET') {
    const { results } = await env.DB.prepare('SELECT day, kind, size, sealed, line FROM days WHERE island = ? ORDER BY day').bind(row.id).all();
    return json({ ...row, days: results });
  }
  if (path === '/api/island' && req.method === 'DELETE') {
    await env.DB.batch([env.DB.prepare('DELETE FROM days WHERE island = ?').bind(row.id), env.DB.prepare('DELETE FROM islands WHERE id = ?').bind(row.id)]);
    return json({ ok: true });
  }
  if (path === '/api/day' && req.method === 'PUT') {
    const b = await req.json().catch(() => ({})), sealed = b.sealed ?? null, line = b.line ?? null;
    if (!int(b.day, 0, 364) || !int(b.kind, 0, 5) || !int(b.size, 1, 3)) return json({ error: 'day' }, 400);
    if (b.day < row.start || b.day > newest || b.day < oldest) return json({ error: 'locked' }, 409);
    if (sealed !== null && !(typeof sealed === 'string' && /^[\w-]{20,1200}$/.test(sealed))) return json({ error: 'line' }, 400);
    if (line !== null && !(row.open && typeof line === 'string' && line.length <= 160)) return json({ error: 'line' }, 400);
    await env.DB.prepare('INSERT INTO days (island, day, kind, size, sealed, line, at) VALUES (?1,?2,?3,?4,?5,?6,?7) ON CONFLICT (island, day) DO UPDATE SET kind=?3, size=?4, sealed=?5, line=?6, at=?7')
      .bind(row.id, b.day, b.kind, b.size, sealed, line, now).run();
    return json({ ok: true });
  }
  return json({ error: 'method' }, 405);
}
