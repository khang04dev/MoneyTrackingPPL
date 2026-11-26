import test from 'node:test';
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import { LedgerEngine } from '../web/db/engine.js';
import { isDeleted, materialize, mergeOperation } from '../web/sync/protocol.js';
import sample from '../web/sample-transactions.json' with { type: 'json' };

const make = (options = {}) => {
  const sqlite = new DatabaseSync(options.path || ':memory:');
  const db = { exec: (sql) => sqlite.exec(sql), run: (sql, params = []) => sqlite.prepare(sql).run(...params), all: (sql, params = []) => sqlite.prepare(sql).all(...params) };
  const engine = new LedgerEngine(db, options);
  engine.initialize({ sample, personal: [], mode: 'personal' });
  return { engine, sqlite, db };
};
const entry = { id: 'entry-1', amountCents: 4250, description: 'Groceries', date: '2026-11-27', type: 'expense', category: 'Food & drink' };
const exchange = (from, to, id = 'personal') => {
  const ops = from.pending(id);
  to.atomic(() => ops.forEach((op) => to.apply(id, op)));
  from.receive(id, { protocol: 1, changes: [], acknowledged: ops.map(({ id }) => id), cursor: '0' }, ops.map(({ id }) => id));
};

test('migration preserves personal/sample totals, is transactional and runs once', () => {
  const { engine } = make();
  assert.equal(engine.listTransactions('sample').length, 149);
  assert.equal(engine.summary('sample', '2026-11').spending, 166195);
  engine.save('personal', entry);
  engine.initialize({ sample: [], personal: [], mode: 'sample' });
  assert.deepEqual(engine.listTransactions('personal'), [entry]);
  assert.equal(engine.answer('personal', 'How much did I spend today?', '', new Date(2026, 10, 27)).text, 'You spent $42.50 on Nov 27, 2026.');
});

test('saving an entry rolls back if its queue insertion fails', () => {
  const { engine, db } = make();
  db.exec("CREATE TRIGGER reject_queue BEFORE INSERT ON operations WHEN NEW.ledger_id='personal' BEGIN SELECT RAISE(ABORT,'disk full'); END;");
  assert.throws(() => engine.save('personal', entry), /disk full/);
  assert.deepEqual(engine.listTransactions('personal'), []);
  assert.equal(engine.status('personal').pending, 0);
});

test('invalid old data leaves migration unmarked and no partial ledgers', () => {
  const sqlite = new DatabaseSync(':memory:');
  const db = { exec: (sql) => sqlite.exec(sql), run: (sql, params = []) => sqlite.prepare(sql).run(...params), all: (sql, params = []) => sqlite.prepare(sql).all(...params) };
  const engine = new LedgerEngine(db);
  assert.throws(() => engine.initialize({ sample, personal: [entry, { ...entry, id: 'broken', amountCents: 1.1 }] }), /integer/);
  assert.equal(engine.meta('legacy-imported'), undefined);
  assert.equal(db.all('SELECT * FROM ledgers').length, 0);
});

test('two clients converge on independent fields, including duplicated and reordered messages', () => {
  const a = make().engine; const b = make().engine;
  a.save('personal', entry); exchange(a, b);
  a.save('personal', { ...entry, amountCents: 5000 }, true);
  b.save('personal', { ...entry, description: 'Weekly groceries' }, true);
  const all = [...a.pending('personal'), ...b.pending('personal')];
  for (const engine of [a, b]) engine.atomic(() => [...all, ...all].reverse().forEach((op) => engine.apply('personal', op)));
  assert.deepEqual(a.listTransactions('personal'), b.listTransactions('personal'));
  assert.equal(a.listTransactions('personal')[0].amountCents, 5000);
  assert.equal(a.listTransactions('personal')[0].description, 'Weekly groceries');
});

test('same-field conflicts retain both alternatives in history and use higher clock', () => {
  const a = make().engine; const b = make().engine;
  a.save('personal', entry); exchange(a, b);
  a.save('personal', { ...entry, amountCents: 100 }, true);
  b.save('personal', { ...entry, amountCents: 200 }, true);
  const all = [...a.pending('personal'), ...b.pending('personal')].sort((x, y) => x.clock < y.clock ? -1 : 1);
  a.atomic(() => all.reverse().forEach((op) => a.apply('personal', op)));
  assert.equal(a.listTransactions('personal')[0].amountCents, all[0].fields.amountCents);
  assert.equal(a.history('personal').changes.length, 3);
});

test('an open edit form changes only dirty fields when remote edits arrive', () => {
  const a = make().engine; const b = make().engine;
  a.save('personal', entry); exchange(a, b);
  const baseline = structuredClone(entry);
  b.save('personal', { ...entry, description: 'Remote description' }, true); exchange(b, a);
  a.save('personal', { ...baseline, amountCents: 5000 }, true, baseline);
  assert.equal(a.listTransactions('personal')[0].description, 'Remote description');
  assert.equal(a.listTransactions('personal')[0].amountCents, 5000);
});

test('delete wins edits; explicit restore clears observed deletions only, in any order', () => {
  const a = make().engine; const b = make().engine;
  a.save('personal', entry); const creation = a.pending('personal')[0]; exchange(a, b);
  a.remove('personal', entry.id); const deletion = a.pending('personal')[0];
  b.save('personal', { ...entry, amountCents: 999 }, true); const edit = b.pending('personal')[0];
  a.atomic(() => a.apply('personal', edit)); assert.equal(a.listTransactions('personal').length, 0);
  a.restore('personal', entry.id); const restore = a.pending('personal').find((op) => op.kind === 'restore');
  let state;
  for (const op of [restore, edit, deletion, creation, deletion]) state = mergeOperation(state, op);
  assert.equal(isDeleted(state), false); assert.equal(materialize(state).amountCents, 999);
  b.remove('personal', entry.id); const concurrentDelete = b.pending('personal').find((op) => op.kind === 'delete');
  state = mergeOperation(state, concurrentDelete); assert.equal(isDeleted(state), true);
});

test('sync acknowledgement, incoming changes and cursor commit together', () => {
  const { engine } = make(); engine.save('personal', entry); const op = engine.pending('personal')[0];
  assert.throws(() => engine.receive('personal', { protocol: 1, cursor: '23', acknowledged: [op.id], changes: [{ ...op, id: 'bad', protocol: 2 }] }, [op.id]), /protocol/);
  assert.equal(engine.status('personal').cursor, '0'); assert.equal(engine.status('personal').pending, 1);
  engine.receive('personal', { protocol: 1, cursor: '23', acknowledged: [op.id], changes: [op] }, [op.id]);
  assert.equal(engine.status('personal').cursor, '23'); assert.equal(engine.status('personal').pending, 0);
});

test('account linking is explicit and isolates each owner from local and sample entries', () => {
  const { engine } = make(); engine.save('personal', entry);
  const first = engine.connectAccount('alice', true);
  assert.equal(engine.listTransactions(first).length, 1);
  assert.equal(engine.status(first).owner, 'alice');
  const second = engine.connectAccount('bob');
  assert.equal(engine.listTransactions(second).length, 0); assert.equal(engine.pending(second).length, 0);
  assert.equal(engine.listTransactions('personal').length, 1);
});

test('backup and local checkpoints retain tombstones, history and unsent changes', () => {
  const { engine } = make(); engine.save('personal', entry); engine.remove('personal', entry.id);
  engine.checkpoint('personal');
  const saved = engine.exportCheckpoint('personal', engine.checkpoints('personal')[0].id);
  assert.equal(saved.operations.filter(({ pending }) => pending).length, 2);
  const recovered = engine.importBackup(saved);
  assert.equal(engine.history(recovered).deleted.length, 1);
  engine.restore(recovered, entry.id);
  assert.deepEqual(engine.listTransactions(recovered), [entry]);
  assert.equal(engine.history('personal').deleted.length, 1);
  assert.throws(() => engine.importBackup({ ...saved, records: [] }), /history/);
});
