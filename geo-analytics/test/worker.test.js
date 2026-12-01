import assert from 'node:assert/strict';
import { test } from 'node:test';
import worker, { serviceIds, summarize } from '../src/index.js';

const token = 'token-numai-pentru-test';
const url = 'https://geo-analytics.example/api/summary?from=2026-12-01&to=2026-12-01';
const request = (target = url, auth = true) => new Request(target, { headers: auth ? { Authorization: `Bearer ${token}` } : {} });
const env = rows => ({ ANALYTICS_TOKEN: token, DB: { prepare: () => ({ bind: () => ({ all: async () => ({ results: rows }) }) }) } });

test('fără autentificare nu divulgă statistici', async () => {
  const response = await worker.fetch(request(url, false), env([]));
  assert.equal(response.status, 401);
});

test('cerere validă, fără conversii', async () => {
  const response = await worker.fetch(request(), env([]));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).total_cereri_unice, 0);
});

test('aceeași cerere poate include două servicii dar este un lead', () => {
  assert.deepEqual(serviceIds('01 · Verificare | 08 · Monitorizare | 01 · Verificare'), ['01', '08']);
  const result = summarize([{ obiectiv: '01 · Verificare | 08 · Monitorizare', utm_source: 'chatgpt.com' }]);
  assert.equal(result.total_cereri_unice, 1);
  assert.equal(result.servicii['01'], 1);
  assert.equal(result.servicii['08'], 1);
});

test('fără UTM, sursa rămâne necunoscută', () => {
  const result = summarize([{ obiectiv: 'Solicitare recomandare', utm_source: '' }]);
  assert.equal(result.surse.necunoscuta, 1);
  assert.equal(result.servicii.nespecificat, 1);
  assert.equal(result.surse.direct, undefined);
});

test('respinge intervale de date invalide', async () => {
  const response = await worker.fetch(request('https://geo-analytics.example/api/summary?from=2026-02-30&to=2026-12-01'), env([]));
  assert.equal(response.status, 400);
});

test('semnalează lipsa D1 fără expunere de date', async () => {
  const response = await worker.fetch(request(), { ANALYTICS_TOKEN: token });
  assert.equal(response.status, 503);
});
