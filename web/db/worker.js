import sqlite3InitModule from '../vendor/sqlite3.mjs';
import { LedgerEngine } from './engine.js';

let engine;
const ready = (async () => {
  if (!navigator.locks) throw new Error('This browser cannot safely coordinate database tabs. Use a current Chrome, Edge, Firefox, or Safari.');
  let resolveLock;
  const acquired = new Promise((resolve) => { resolveLock = resolve; });
  navigator.locks.request('pocket-ledger-database', { ifAvailable: true }, async (lock) => {
    resolveLock(!!lock);
    if (lock) await new Promise(() => {});
  }).catch(() => resolveLock(false));
  if (!await acquired) throw new Error('Pocket Ledger is already open in another tab. Close that tab, then retry here.');
  const sqlite3 = await sqlite3InitModule({ print: () => {}, printErr: console.error });
  const pool = await sqlite3.installOpfsSAHPoolVfs({ name: 'pocket-ledger', directory: '.pocket-ledger', initialCapacity: 6 });
  const sqlite = new pool.OpfsSAHPoolDb('/ledger.sqlite3');
  const db = {
    exec: (sql) => sqlite.exec(sql),
    run: (sql, bind = []) => sqlite.exec({ sql, bind }),
    all: (sql, bind = []) => sqlite.exec({ sql, bind, rowMode: 'object', returnValue: 'resultRows' }),
  };
  const result = db.all('PRAGMA quick_check');
  if (result[0]?.quick_check !== 'ok') throw new Error('The local database needs recovery. Your files were kept. Export site storage before replacing them.');
  engine = new LedgerEngine(db);
})();
ready.catch(() => {});
let queue = Promise.resolve();
self.onmessage = ({ data: { id, method, args } }) => {
  queue = queue.then(async () => {
    try {
      await ready;
      const allowed = ['initialize','listTransactions','summary','answer','save','remove','restore','status','pending','receive','connectAccount','useLocal','history','exportBackup','checkpoint','checkpoints','exportCheckpoint','importBackup','reapplyAmount','forgetLedger','setMode','listLedgers','selectPersonal'];
      if (!allowed.includes(method)) throw new Error('Unsupported database command.');
      self.postMessage({ id, result: await engine[method](...args) });
    } catch (error) { self.postMessage({ id, error: error.message || 'The local database could not complete this action.' }); }
  });
};
