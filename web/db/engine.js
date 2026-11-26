import { summarize } from '../ledger.js';
import { answerQuestion } from '../chat.js';
import { assert, entryFields, groups, isDeleted, materialize, MAX_RECORDS, mergeOperation,
  nextClock, PROTOCOL, validateEntry, validateOperation } from '../sync/protocol.js';

// The adapter supplies exec(sql), run(sql, parameters), and all(sql, parameters).
// Browser production uses SQLite WASM; tests use Node's SQLite with the same SQL.
export class LedgerEngine {
  constructor(db, { uuid = () => crypto.randomUUID(), now = () => Date.now() } = {}) {
    this.db = db; this.uuid = uuid; this.now = now;
    if (db.all("SELECT name FROM sqlite_master WHERE type='table' AND name='migrations'").length) {
      assert(db.all('SELECT version FROM migrations').every(({ version }) => version <= 2), 'This database needs a newer Pocket Ledger version.');
    }
    db.exec('PRAGMA foreign_keys=ON');
    this.atomic(() => {
      db.exec(`
      CREATE TABLE IF NOT EXISTS migrations(version INTEGER PRIMARY KEY);
      CREATE TABLE IF NOT EXISTS metadata(key TEXT PRIMARY KEY, value TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS ledgers(id TEXT PRIMARY KEY, name TEXT NOT NULL, owner TEXT,
        cursor TEXT NOT NULL DEFAULT '0', last_sync TEXT, ready INTEGER NOT NULL DEFAULT 1);
      CREATE TABLE IF NOT EXISTS records(ledger_id TEXT NOT NULL REFERENCES ledgers(id),
        id TEXT NOT NULL, state TEXT NOT NULL, PRIMARY KEY(ledger_id,id));
      CREATE TABLE IF NOT EXISTS operations(ledger_id TEXT NOT NULL REFERENCES ledgers(id),
        id TEXT NOT NULL, body TEXT NOT NULL, pending INTEGER NOT NULL,
        received_at TEXT NOT NULL, PRIMARY KEY(ledger_id,id));
      CREATE INDEX IF NOT EXISTS pending_operations ON operations(ledger_id,pending);
      CREATE TABLE IF NOT EXISTS checkpoints(id TEXT PRIMARY KEY, ledger_id TEXT NOT NULL,
        created_at TEXT NOT NULL, body TEXT NOT NULL);
      INSERT OR IGNORE INTO migrations VALUES(1);`);
      const versions = db.all('SELECT version FROM migrations');
      assert(versions.every(({ version }) => version <= 2), 'This database needs a newer Pocket Ledger version.');
      if (!db.all('PRAGMA table_info(ledgers)').some(({ name }) => name === 'ready')) db.exec('ALTER TABLE ledgers ADD COLUMN ready INTEGER NOT NULL DEFAULT 1');
      db.exec('INSERT OR IGNORE INTO migrations VALUES(2)');
    });
    if (!this.meta('device')) this.setMeta('device', this.uuid());
    this.deviceId = this.meta('device');
  }
  meta(key) { return this.db.all('SELECT value FROM metadata WHERE key=?', [key])[0]?.value; }
  setMeta(key, value) { this.db.run('INSERT INTO metadata VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value', [key, String(value)]); }
  atomic(fn) {
    this.db.exec('BEGIN IMMEDIATE');
    try { const result = fn(); this.db.exec('COMMIT'); return result; }
    catch (error) { this.db.exec('ROLLBACK'); throw error; }
  }
  ensureLedger(id, name = 'My ledger', owner = null) {
    this.db.run('INSERT OR IGNORE INTO ledgers(id,name,owner) VALUES(?,?,?)', [id, name, owner]);
  }
  initialize({ sample, personal, mode, migrationError }) {
    if (!this.meta('legacy-imported')) this.atomic(() => {
      this.ensureLedger('sample', 'Sample ledger'); this.ensureLedger('personal');
      assert(!migrationError, migrationError);
      for (const [id, entries] of [['sample', sample], ['personal', personal]]) {
        assert(Array.isArray(entries) && entries.length <= MAX_RECORDS, 'The old ledger is too large or damaged. Export the original browser data before continuing.');
        const ids = new Set();
        for (const entry of entries) {
          validateEntry(entry);
          assert(!ids.has(entry.id), 'Duplicate IDs in the old ledger. Original data has been kept.');
          ids.add(entry.id); this.writeEntry(id, entry);
        }
      }
      this.setMeta('legacy-imported', '1');
      this.setMeta('active-personal', 'personal');
      this.setMeta('mode', mode === 'personal' ? 'personal' : 'sample');
    });
    return { mode: this.meta('mode'), personalId: this.meta('active-personal') || 'personal', deviceId: this.deviceId };
  }
  ledger(id) { const ledger = this.db.all('SELECT * FROM ledgers WHERE id=?', [id])[0]; assert(ledger, 'Ledger not found.'); return ledger; }
  states(id) { this.ledger(id); return this.db.all('SELECT state FROM records WHERE ledger_id=? ORDER BY rowid', [id]).map(({ state }) => JSON.parse(state)); }
  listTransactions(id, filters = {}) {
    return this.states(id).filter((record) => !isDeleted(record)).map(materialize).filter((entry) => entry &&
      (!filters.prefix || entry.date.startsWith(filters.prefix)) && (!filters.type || entry.type === filters.type) &&
      (!filters.category || entry.category === filters.category));
  }
  summary(id, period = '') { return summarize(this.listTransactions(id), period); }
  answer(id, input, period, today) { return answerQuestion(input, this.listTransactions(id), period, new Date(today)); }
  record(id, recordId) { const row = this.db.all('SELECT state FROM records WHERE ledger_id=? AND id=?', [id, recordId])[0]; return row && JSON.parse(row.state); }
  clock() { const value = nextClock(this.meta('clock'), this.deviceId, this.now()); this.setMeta('clock', value); return value; }
  apply(id, op, pending = false) {
    validateOperation(op, this.now());
    assert(op.ledgerId === (id === 'sample' ? 'sample' : 'main'), 'Operation belongs to a different ledger.');
    if (this.db.all('SELECT 1 FROM operations WHERE ledger_id=? AND id=?', [id, op.id]).length) return;
    const old = this.record(id, op.recordId);
    if (!old) assert(this.db.all('SELECT COUNT(*) AS n FROM records WHERE ledger_id=?', [id])[0].n < MAX_RECORDS, 'Ledger has reached 100,000 records.');
    const state = mergeOperation(old, op);
    this.db.run('INSERT INTO records VALUES(?,?,?) ON CONFLICT(ledger_id,id) DO UPDATE SET state=excluded.state', [id, op.recordId, JSON.stringify(state)]);
    this.db.run('INSERT INTO operations VALUES(?,?,?,?,?)', [id, op.id, JSON.stringify(op), pending ? 1 : 0, new Date(this.now()).toISOString()]);
    if (!this.meta('clock') || op.clock > this.meta('clock')) this.setMeta('clock', op.clock);
  }
  makeOperation(id, recordId, kind, fields = {}, restores = []) {
    return { protocol: PROTOCOL, id: this.uuid(), ledgerId: id === 'sample' ? 'sample' : 'main',
      deviceId: this.deviceId, recordId, clock: this.clock(), kind, fields, restores };
  }
  writeEntry(id, entry, editing = false, baseline = null) {
    validateEntry(entry); this.ledger(id);
    const old = this.record(id, entry.id);
    assert(!old || !isDeleted(old), 'This entry was deleted. Restore it from Data & sync before editing.');
    assert(!editing || old, 'This transaction no longer exists.');
    const fields = entryFields(entry);
    if (baseline) { validateEntry(baseline); assert(baseline.id === entry.id, 'Invalid edit baseline.'); }
    const previous = baseline ? entryFields(baseline) : old?.values;
    if (previous) for (const key of groups) if (JSON.stringify(fields[key]) === JSON.stringify(previous[key])) delete fields[key];
    if (Object.keys(fields).length) this.apply(id, this.makeOperation(id, entry.id, 'put', fields), id !== 'sample');
  }
  save(id, entry, editing, baseline) { return this.atomic(() => { this.writeEntry(id, entry, editing, baseline); return this.listTransactions(id); }); }
  remove(id, recordId) {
    return this.atomic(() => {
      assert(this.record(id, recordId), 'Transaction not found.');
      this.apply(id, this.makeOperation(id, recordId, 'delete'), id !== 'sample');
      return this.listTransactions(id);
    });
  }
  restore(id, recordId) {
    return this.atomic(() => {
      const record = this.record(id, recordId); assert(record && isDeleted(record), 'This entry is not deleted.');
      this.apply(id, this.makeOperation(id, recordId, 'restore', {}, record.deletes.filter((deletion) => !record.restored.includes(deletion))), id !== 'sample');
      return this.listTransactions(id);
    });
  }
  status(id) {
    const ledger = this.ledger(id);
    return { ...ledger, pending: this.db.all('SELECT COUNT(*) AS n FROM operations WHERE ledger_id=? AND pending=1', [id])[0].n,
      deviceId: this.deviceId, records: this.states(id).length };
  }
  pending(id) { return this.db.all('SELECT body FROM operations WHERE ledger_id=? AND pending=1 ORDER BY rowid LIMIT 100', [id]).map(({ body }) => JSON.parse(body)); }
  receive(id, response, uploadedIds, initialComplete = false) {
    assert(response.protocol === PROTOCOL && Array.isArray(response.changes) && response.changes.length <= 500 && Array.isArray(response.acknowledged), 'Invalid sync response.');
    assert(typeof response.cursor === 'string' && /^\d{1,19}$/.test(response.cursor) && BigInt(response.cursor) >= BigInt(this.ledger(id).cursor), 'Invalid sync cursor.');
    assert(response.acknowledged.every((ack) => uploadedIds.includes(ack)), 'Server acknowledged an unsent operation.');
    return this.atomic(() => {
      for (const op of response.changes) this.apply(id, op);
      for (const ack of response.acknowledged) this.db.run('UPDATE operations SET pending=0 WHERE ledger_id=? AND id=?', [id, ack]);
      this.db.run('UPDATE ledgers SET cursor=?,last_sync=?,ready=CASE WHEN ? THEN 1 ELSE ready END WHERE id=?', [response.cursor, new Date(this.now()).toISOString(), initialComplete ? 1 : 0, id]);
      return this.status(id);
    });
  }
  connectAccount(uid, importLocal = false, sourceId = 'personal') {
    assert(typeof uid === 'string' && uid.length > 0 && uid.length <= 128, 'Invalid account.');
    return this.atomic(() => {
      const id = `account:${uid}`;
      this.db.run('INSERT OR IGNORE INTO ledgers(id,name,owner,ready) VALUES(?,?,?,0)', [id, 'Google ledger', uid]);
      if (importLocal) {
        assert(sourceId !== 'sample' && !this.ledger(sourceId).owner, 'Only an unconnected personal ledger can be copied.');
        assert(!this.meta(`linked:${uid}:${sourceId}`), 'Local entries have already been copied to this account.');
        for (const entry of this.listTransactions(sourceId)) this.writeEntry(id, { ...entry, id: this.uuid() });
        this.setMeta(`linked:${uid}:${sourceId}`, '1');
      }
      this.setMeta('active-personal', id); this.setMeta('mode', 'personal'); return id;
    });
  }
  useLocal() { this.setMeta('active-personal', 'personal'); return 'personal'; }
  listLedgers() { return this.db.all('SELECT id,name,owner FROM ledgers ORDER BY rowid'); }
  selectPersonal(id) {
    assert(id !== 'sample', 'Choose a personal ledger.'); this.ledger(id);
    this.atomic(() => { this.setMeta('active-personal', id); this.setMeta('mode', 'personal'); });
    return id;
  }
  setMode(mode) { assert(['sample', 'personal'].includes(mode), 'Invalid ledger selection.'); this.setMeta('mode', mode); }
  reapplyAmount(id, recordId, amountCents) {
    const state = this.record(id, recordId);
    assert(state && !isDeleted(state), 'Restore this entry before editing.');
    return this.save(id, { ...materialize(state), amountCents }, true);
  }
  forgetLedger(id) {
    assert(this.ledger(id).owner, 'Only an account copy can be removed.');
    return this.atomic(() => {
      for (const table of ['records', 'operations', 'checkpoints']) this.db.run(`DELETE FROM ${table} WHERE ledger_id=?`, [id]);
      this.db.run('DELETE FROM ledgers WHERE id=?', [id]);
      this.setMeta('active-personal', 'personal');
    });
  }
  history(id) {
    const deleted = this.states(id).filter(isDeleted).map((record) => materialize(record) || { id: record.id, description: 'Deleted entry awaiting its creation' });
    const changes = this.db.all('SELECT body,pending,received_at FROM operations WHERE ledger_id=? ORDER BY rowid DESC LIMIT 60', [id])
      .map(({ body, ...rest }) => ({ ...rest, ...JSON.parse(body) }));
    return { deleted, changes };
  }
  exportBackup(id) {
    return { format: 'pocket-ledger', version: 1, currency: 'USD', exportedAt: new Date(this.now()).toISOString(),
      ledger: this.ledger(id), records: this.states(id),
      operations: this.db.all('SELECT body,pending,received_at FROM operations WHERE ledger_id=? ORDER BY rowid', [id]).map(({ body, ...rest }) => ({ ...rest, operation: JSON.parse(body) })) };
  }
  checkpoint(id) {
    const backup = this.exportBackup(id); const stamp = backup.exportedAt;
    const last = this.db.all('SELECT created_at FROM checkpoints WHERE ledger_id=? ORDER BY created_at DESC LIMIT 1', [id])[0];
    if (last && stamp.slice(0, 10) === last.created_at.slice(0, 10)) return;
    this.atomic(() => {
      this.db.run('INSERT INTO checkpoints VALUES(?,?,?,?)', [this.uuid(), id, stamp, JSON.stringify(backup)]);
      this.db.run('DELETE FROM checkpoints WHERE ledger_id=? AND id NOT IN (SELECT id FROM checkpoints WHERE ledger_id=? ORDER BY created_at DESC LIMIT 3)', [id, id]);
    });
  }
  checkpoints(id) { return this.db.all('SELECT id,created_at FROM checkpoints WHERE ledger_id=? ORDER BY created_at DESC', [id]); }
  exportCheckpoint(id, checkpointId) {
    const row = this.db.all('SELECT body FROM checkpoints WHERE ledger_id=? AND id=?', [id, checkpointId])[0];
    assert(row, 'Checkpoint not found.'); return JSON.parse(row.body);
  }
  importBackup(backup) {
    assert(backup?.format === 'pocket-ledger' && backup.version === 1 && backup.currency === 'USD' && Array.isArray(backup.records) && backup.records.length <= MAX_RECORDS && Array.isArray(backup.operations), 'Unsupported Pocket Ledger backup.');
    // Rebuild from the documented operation log, then compare the exported state.
    const records = new Map();
    for (const { operation: op } of backup.operations) {
      validateOperation(op, this.now());
      records.set(op.recordId, mergeOperation(records.get(op.recordId), op));
    }
    assert(records.size === backup.records.length, 'Incomplete backup history.');
    for (const record of backup.records) {
      const rebuilt = records.get(record.id);
      assert(rebuilt && JSON.stringify(rebuilt.values) === JSON.stringify(record.values) && JSON.stringify(rebuilt.deletes) === JSON.stringify(record.deletes) && JSON.stringify(rebuilt.restored) === JSON.stringify(record.restored), 'Backup state does not match its history.');
      const entry = materialize(rebuilt); if (entry) validateEntry(entry);
    }
    return this.atomic(() => {
      const id = `recovery:${this.uuid()}`; this.ensureLedger(id, 'Recovered ledger');
      for (const { operation: old } of backup.operations) this.apply(id, { ...old, ledgerId: 'main' });
      // A recovered ledger is local and unassociated with the original account.
      // Its existing history is retained; account linking imports visible entries explicitly.
      this.setMeta('active-personal', id); this.setMeta('mode', 'personal'); return id;
    });
  }
}
