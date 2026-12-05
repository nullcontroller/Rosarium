import test from 'node:test';
import assert from 'node:assert/strict';
import { clientIdFromGaCookie, readGaCookies, readTagClientId, readClientIdentity, browserLabels } from '../src/lib/client-id.mjs';

test('only the known _ga client format is decoded, preserving full numeric precision', () => {
  assert.equal(clientIdFromGaCookie('GA1.2.12345678901234567890.1700000000'), '12345678901234567890.1700000000');
  for (const value of ['GS2.1.s123$o1', 'GA1.1.123', '<script>alert(1)</script>', '', undefined]) assert.equal(clientIdFromGaCookie(value), null);
});

test('Cookie Store requests only _ga and ignores unrelated results', async () => {
  const calls = [];
  const environment = { cookieStore: { getAll: async filter => { calls.push(filter); return [{ name: '_ga', value: 'GA1.1.123.456' }, { name: 'session_secret', value: 'never-return-this' }]; } }, get document() { throw Error('must not read cookie header'); } };
  assert.deepEqual(await readGaCookies(environment), { values: ['GA1.1.123.456'], readable: true });
  assert.deepEqual(calls, [{ name: '_ga' }]);
});

test('legacy fallback retains exact _ga only; denied cookies are reported without exceptions', async () => {
  const environment = { document: { cookie: 'session_secret=private; _ga_STREAM=GS2.1.s1; _ga=GA1.1.123.456; not_ga=unrelated' } };
  assert.deepEqual(await readGaCookies(environment), { values: ['GA1.1.123.456'], readable: true });
  assert.deepEqual(await readGaCookies({ get document() { throw Error('denied'); } }), { values: [], readable: false });
});

test('official get takes precedence and issues no configuration or event commands', async () => {
  const commands = [];
  const result = await readClientIdentity({ document: { cookie: '_ga=GA1.1.123.456' }, gtag: (...args) => { commands.push(args.slice(0, 3)); args[3]('987.654'); } }, 'G-TEST', 30);
  assert.deepEqual(commands, [['get', 'G-TEST', 'client_id']]);
  assert.equal(result.clientId, '987.654');
  assert.equal(result.source, 'tag');
  assert.equal(result.mismatch, true);
});

test('late initialization is queried once; absent or non-responsive tags time out to existing cookie', async () => {
  let tag;
  const timer = setTimeout(() => { tag = (_, __, ___, callback) => callback('123.456'); }, 5);
  assert.equal(await readTagClientId(() => tag, 'G-TEST', 50), '123.456');
  clearTimeout(timer);
  for (const gtag of [undefined, () => {}, () => { throw Error('blocked'); }]) {
    const result = await readClientIdentity({ document: { cookie: '_ga=GA1.1.123.456' }, gtag }, 'G-TEST', 10);
    assert.equal(result.clientId, '123.456');
    assert.equal(result.source, 'cookie');
  }
});

test('late callbacks cannot overwrite a completed timeout result', async () => {
  let callback;
  const result = await readTagClientId(() => (...args) => { callback = args[3]; }, 'G-TEST', 5);
  assert.equal(result, null);
  callback('123.456');
  assert.equal(result, null);
});

test('missing, unsupported and ambiguous cookies do not manufacture or silently choose IDs', async () => {
  for (const cookie of ['', '_ga=unsupported', '_ga=GA1.1.123.456; _ga=GA1.2.987.654']) {
    const result = await readClientIdentity({ document: { cookie } }, 'G-TEST', 5);
    assert.equal(result.clientId, null);
  }
  const environment = { document: { cookie: '_ga=GA1.1.123.456' } };
  assert.equal((await readClientIdentity(environment, 'G-TEST', 5)).clientId, '123.456');
  environment.document.cookie = '_ga=GA1.1.987.654';
  assert.equal((await readClientIdentity(environment, 'G-TEST', 5)).clientId, '987.654');
});

test('coarse labels distinguish PC, Android Chrome, iOS and Chromium-derived browsers', () => {
  assert.deepEqual(browserLabels({ userAgent: 'Mozilla/5.0 (Windows NT 10.0) Chrome/140.0.0.0 Safari/537.36' }), { device: 'PC', os: 'Windows', browser: 'Google Chrome' });
  assert.deepEqual(browserLabels({ userAgent: 'Mozilla/5.0 (Linux; Android 15) Chrome/140.0.0.0 Mobile Safari/537.36' }), { device: 'スマートフォン', os: 'Android', browser: 'Google Chrome' });
  assert.equal(browserLabels({ userAgent: 'Mozilla/5.0 Chrome/140.0.0.0 Edg/140.0.0.0' }).browser, 'Microsoft Edge');
  assert.equal(browserLabels({ userAgent: 'Mozilla/5.0 Macintosh Safari/605.1.15', platform: 'MacIntel', maxTouchPoints: 5 }).os, 'iOS / iPadOS');
});
