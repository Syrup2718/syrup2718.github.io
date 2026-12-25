import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createViewCountLoader } from '../src/utils/viewCounts.ts';

const options = { site: 'example', start: '2026-07-22' };
const path = '/blog/example/';

test('accepts numeric and comma-formatted counts, including zero', async () => {
  for (const count of [0, 123, '0', '1,234']) {
    const load = createViewCountLoader({ ...options, fetcher: async () => Response.json({ count }) });
    assert.equal(await load(path), String(count));
  }
});

test('only 404 becomes zero; other errors stay unavailable', async () => {
  for (const status of [404, 403, 429, 500, 503]) {
    const load = createViewCountLoader({ ...options, fetcher: async () => new Response('', { status }) });
    assert.equal(await load(path), status === 404 ? '0' : null);
  }
});

test('invalid JSON, invalid counts and network failures stay unavailable', async () => {
  const fetchers = [
    async () => new Response('invalid json'),
    ...[{}, { count: null }, { count: 'not a count' }, { count: -1 }].map((body) => async () => Response.json(body)),
    async () => { throw new TypeError('network unavailable'); },
  ];
  for (const fetcher of fetchers) {
    const load = createViewCountLoader({ ...options, fetcher });
    assert.equal(await load(path), null);
  }
});

test('reuses session cache across loads, expires after five minutes and separates sites/start dates', async () => {
  const data = new Map();
  const storage = { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) };
  let now = 1000;
  let calls = 0;
  const config = { ...options, storage, now: () => now, fetcher: async () => Response.json({ count: ++calls }) };
  assert.equal(await createViewCountLoader(config)(path), '1');
  assert.equal(await createViewCountLoader(config)(path), '1');
  now += 5 * 60 * 1000;
  assert.equal(await createViewCountLoader(config)(path), '2');
  assert.equal(await createViewCountLoader({ ...config, site: 'another' })(path), '3');
  assert.equal(await createViewCountLoader({ ...config, start: '2026-08-01' })(path), '4');
});

test('deduplicates concurrent requests and reuses memory when storage is blocked', async () => {
  let calls = 0;
  const load = createViewCountLoader({
    ...options,
    storage: { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } },
    fetcher: async () => { calls += 1; return Response.json({ count: 7 }); },
  });
  assert.deepEqual(await Promise.all([load(path), load(path)]), ['7', '7']);
  assert.equal(await load(path), '7');
  assert.equal(calls, 1);
});

test('failed responses do not poison cache and can succeed on a later request', async () => {
  let calls = 0;
  const load = createViewCountLoader({ ...options, fetcher: async () => ++calls === 1
    ? new Response('', { status: 500 }) : Response.json({ count: 10 }) });
  assert.equal(await load(path), null);
  assert.equal(await load(path), '10');
});
