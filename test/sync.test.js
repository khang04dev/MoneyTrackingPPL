import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { LedgerEngine } from '../web/db/engine.js';
import { SyncClient } from '../web/sync/client.js';

test('transport bootstraps a full checkpoint, survives a lost acknowledgement and isolates accounts', async () => {
  const sqlite = new DatabaseSync(':memory:');
  const engine = new LedgerEngine({ exec: (sql) => sqlite.exec(sql), run: (sql, values = []) => sqlite.prepare(sql).run(...values), all: (sql, values = []) => sqlite.prepare(sql).all(...values) });
  engine.initialize({ sample: [], personal: [], mode: 'personal' });
  const row = { id: 'local', amountCents: 1200, description: 'Local', date: '2026-11-27', type: 'expense', category: 'Bills' };
  engine.save('personal', row);
  const accountId = engine.connectAccount('alice', true);
  const remote = [];
  for (let n = 0; n < 3; n++) {
    engine.save('personal', { ...row, id: `remote-${n}` });
    remote.push(engine.pending('personal').at(-1));
  }
  const original = { window: globalThis.window, navigator: Object.getOwnPropertyDescriptor(globalThis, 'navigator'), fetch: globalThis.fetch };
  globalThis.window = new EventTarget(); Object.defineProperty(globalThis, 'navigator', { value: { onLine: true }, configurable: true });
  const auth = { user: { uid: 'alice' }, token: async () => 'valid' };
  let loseAcknowledgement = true; const calls = [];
  globalThis.fetch = async (url, options) => {
    const request = JSON.parse(options.body); calls.push({ url, request });
    const initial = url.endsWith('/checkpoint');
    const through = Number(request.through || remote.length);
    for (const op of request.operations) if (!remote.some(({ id }) => id === op.id)) remote.push(op);
    if (!initial && request.operations.length && loseAcknowledgement) { loseAcknowledgement = false; throw new Error('Connection lost after server commit'); }
    const end = initial ? through : remote.length;
    const changes = remote.slice(Number(request.cursor), Math.min(Number(request.cursor) + 2, end));
    const cursor = String(Number(request.cursor) + changes.length);
    return new Response(JSON.stringify({ protocol: 1, cursor, changes, acknowledged: request.operations.map(({ id }) => id), hasMore: Number(cursor) < end, ...(initial ? { through: String(through) } : {}) }));
  };
  const client = new SyncClient({ call: async (method, ...args) => engine[method](...args) }, auth, { syncUrl: 'https://sync.test' });
  client.ledgerId = accountId;
  try {
    await client.sync();
    assert.match(client.message, /Connection lost/);
    assert.equal(engine.status(accountId).ready, 1);
    assert.equal(engine.status(accountId).pending, 1);
    await client.sync();
    assert.equal(engine.status(accountId).pending, 0);
    assert.equal(engine.listTransactions(accountId).length, 4);
    assert.equal(remote.length, 4);
    assert.deepEqual(calls.slice(0, 2).map(({ url }) => url), ['https://sync.test/v1/checkpoint', 'https://sync.test/v1/checkpoint']);
    assert.equal(calls[1].request.through, '3');
    auth.user = { uid: 'bob' };
    const before = calls.length; await client.sync();
    assert.equal(calls.length, before); assert.match(client.message, /this ledger’s Google account/);
  } finally {
    client.close(); sqlite.close(); globalThis.window = original.window; globalThis.fetch = original.fetch;
    Object.defineProperty(globalThis, 'navigator', original.navigator);
  }
});
