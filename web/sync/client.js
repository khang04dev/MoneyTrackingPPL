import { PROTOCOL } from './protocol.js';

export class SyncClient extends EventTarget {
  constructor(database, auth, config, onChange = () => {}) {
    super(); this.db = database; this.auth = auth; this.config = config; this.onChange = onChange;
    this.message = 'Local only'; this.running = false; this.ledgerId = null; this.disposed = false;
    this.retryDelay = 5000;
    this.onlineHandler = () => this.sync();
    window.addEventListener('online', this.onlineHandler);
    window.addEventListener('offline', () => this.setMessage('Offline · changes saved locally'));
    this.interval = setInterval(() => this.sync(), 60000);
  }
  setMessage(message) { this.message = message; this.dispatchEvent(new Event('status')); }
  select(id) { this.ledgerId = id; this.sync(); }
  schedule() {
    clearTimeout(this.timer); this.timer = setTimeout(() => this.sync(), 800);
  }
  async sync() {
    if (this.running || this.disposed || !this.ledgerId) return;
    const id = this.ledgerId;
    this.running = true;
    try {
      let status = await this.db.call('status', id);
      if (!status.owner) { this.setMessage(id === 'sample' ? 'Sample ledger · stays on this device' : 'Local only · saved on this device'); return; }
      if (!this.config.syncUrl) { this.setMessage('Sync service is not configured'); return; }
      if (!navigator.onLine) { this.setMessage('Offline · changes saved locally'); return; }
      if (this.auth.user?.uid !== status.owner) { this.setMessage('Sign in to this ledger’s Google account to sync'); return; }
      this.setMessage('Syncing…');
      let more = true;
      let through;
      while (more && !this.disposed && this.ledgerId === id) {
        const initial = !status.ready;
        const operations = initial ? [] : await this.db.call('pending', id);
        if (initial) this.setMessage('Downloading your complete ledger…');
        const token = await this.auth.token();
        if (this.auth.user?.uid !== status.owner) throw new Error('Account changed. Sync paused.');
        const response = await fetch(`${this.config.syncUrl.replace(/\/$/, '')}/v1/${initial ? 'checkpoint' : 'sync'}`, {
          method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({ protocol: PROTOCOL, ledgerId: 'main', cursor: status.cursor, operations, ...(initial && through ? { through } : {}) }),
          signal: AbortSignal.timeout(20000), cache: 'no-store', credentials: 'omit',
        });
        if (response.status === 401) throw new Error('Your sign-in expired. Sign in again; pending changes are safe.');
        if (!response.ok) {
          const error = await response.json().catch(() => ({}));
          throw new Error(error.error || `Sync paused (HTTP ${response.status}).`);
        }
        const result = await response.json();
        if (this.auth.user?.uid !== status.owner) throw new Error('Account changed. Sync paused.');
        status = await this.db.call('receive', id, result, operations.map(({ id }) => id), initial && !result.hasMore);
        through = result.through;
        more = initial || result.hasMore === true || status.pending > 0;
        await this.onChange(id);
      }
      this.retryDelay = 5000;
      await this.db.call('checkpoint', id).catch(() => {});
      if (this.ledgerId === id) this.setMessage(`Last synced ${new Date(status.last_sync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
    } catch (error) {
      this.setMessage(error.message || 'Sync paused · changes saved locally');
      clearTimeout(this.timer);
      this.timer = setTimeout(() => this.sync(), this.retryDelay);
      this.retryDelay = Math.min(this.retryDelay * 2, 300000);
    } finally { this.running = false; }
  }
  close() { this.disposed = true; clearInterval(this.interval); clearTimeout(this.timer); window.removeEventListener('online', this.onlineHandler); }
}
