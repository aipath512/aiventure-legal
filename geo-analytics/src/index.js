const JSON_HEADERS = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' };

function reply(body, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: JSON_HEADERS });
}

function parseDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

function serviceIds(objective) {
  const matches = String(objective || '').matchAll(/(?:^|\|\s*)(0[1-9]|1[01])\s*[·.\-]/g);
  const codes = [...new Set([...matches].map(m => m[1]))];
  return codes.length ? codes : ['nespecificat'];
}

function sourceOf(row) {
  const value = String(row.utm_source || '').trim().toLowerCase();
  return value || 'necunoscuta';
}

function summarize(rows, truncated = false) {
  const sources = {}, services = {};
  for (const row of rows) {
    const source = sourceOf(row);
    sources[source] = (sources[source] || 0) + 1;
    for (const code of serviceIds(row.obiectiv)) services[code] = (services[code] || 0) + 1;
  }
  return {
    total_cereri_unice: rows.length,
    surse: sources,
    servicii: services,
    nota: 'Un lead este numarat o singura data in total; poate figura la mai multe servicii. Fara UTM, sursa este necunoscuta, nu direct.',
    trunchiat: truncated,
  };
}

async function authorized(request, token) {
  if (!token || typeof token !== 'string') return false;
  const provided = request.headers.get('authorization') || '';
  const expected = `Bearer ${token}`;
  // Compara hash-uri, fără comparație timpurie dependentă de lungime.
  const digest = async text => new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text)));
  const [a, b] = await Promise.all([digest(provided), digest(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function fetch(request, env) {
  if (!(await authorized(request, env.ANALYTICS_TOKEN))) return reply({ error: 'Neautorizat' }, 401);
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.pathname !== '/api/summary') return reply({ error: 'Ruta inexistenta' }, 404);
  const from = parseDate(url.searchParams.get('from'));
  const to = parseDate(url.searchParams.get('to'));
  if (!from || !to || from > to || (to - from) / 86400000 > 366) {
    return reply({ error: 'Foloseste from si to ca YYYY-MM-DD, interval maxim 366 zile' }, 400);
  }
  if (!env.DB) return reply({ error: 'D1 indisponibil' }, 503);
  const toExclusive = new Date(to.getTime() + 86400000).toISOString();
  try {
    const result = await env.DB.prepare(`
      SELECT l.obiectiv, l.utm_source
      FROM conversie_geo c
      INNER JOIN lead l ON l.lead_uid = c.lead_uid
      WHERE c.ts >= ? AND c.ts < ?
      ORDER BY c.ts DESC LIMIT 10001
    `).bind(from.toISOString(), toExclusive).all();
    const rows = result.results || [];
    const truncated = rows.length > 10000;
    return reply({ perioada: { from: url.searchParams.get('from'), to: url.searchParams.get('to') }, ...summarize(rows.slice(0, 10000), truncated) });
  } catch (_) {
    return reply({ error: 'Citirea datelor nu este disponibila' }, 503);
  }
}

export default { fetch };
export { serviceIds, sourceOf, summarize };
