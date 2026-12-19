'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

const isolated = process.env.MANUS_WEBDEV_TEST_ACTIVE === '1' && Boolean(process.env.DATABASE_URL);

test('short-share API stores only the approved snapshot and expires it after 90 days', { skip: !isolated }, async t => {
  const { migrate } = require('../lib/migrate.cjs');
  const { getPool, closePool } = require('../lib/db.cjs');
  const { createServer } = require('../server.js');
  await migrate();

  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  t.after(async () => {
    await new Promise(resolve => server.close(resolve));
    await closePool();
  });

  const snapshot = {
    version: 1,
    profile: { name: 'Kurokawa', av: { skin: 3, hair: 2, hc: 4, eyes: 1, outfit: 'cyber', acc: 'glasses', aura: 'cyan' } },
    records: { 'digital/programacao/python': { s: 'known', l: 5 } },
    custom: [],
    notes: { private: 'this must never be stored' },
  };
  const created = await fetch(`${base}/api/shares`, {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(snapshot),
  });
  assert.equal(created.status, 201);
  const createdBody = await created.json();
  assert.match(createdBody.code, /^[A-Za-z0-9_-]{16}$/);
  const remaining = Date.parse(createdBody.expiresAt) - Date.now();
  assert.ok(remaining > 89 * 24 * 60 * 60 * 1000, 'expiry should be roughly 90 days ahead');
  assert.ok(remaining <= 90 * 24 * 60 * 60 * 1000 + 60_000, 'expiry should not exceed 90 days');

  const fetched = await fetch(`${base}/api/shares/${createdBody.code}`, { cache: 'no-store' });
  assert.equal(fetched.status, 200);
  const fetchedBody = await fetched.json();
  assert.equal(fetchedBody.snapshot.profile.name, 'Kurokawa');
  assert.deepEqual(fetchedBody.snapshot.records, snapshot.records);
  assert.equal(Object.hasOwn(fetchedBody.snapshot, 'notes'), false);

  const invalid = await fetch(`${base}/api/shares`, {
    method: 'POST', headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ version: 2, profile: {}, records: {}, custom: [] }),
  });
  assert.equal(invalid.status, 400);

  const pool = getPool();
  await pool.execute(
    'UPDATE profile_shares SET expires_at = DATE_SUB(UTC_TIMESTAMP(), INTERVAL 1 SECOND) WHERE share_code = ?',
    [createdBody.code]
  );
  const expired = await fetch(`${base}/api/shares/${createdBody.code}`, { cache: 'no-store' });
  assert.equal(expired.status, 404);
  const [rows] = await pool.execute('SELECT share_code FROM profile_shares WHERE share_code = ?', [createdBody.code]);
  assert.equal(rows.length, 0, 'expired snapshot should be physically removed during cleanup');
});
