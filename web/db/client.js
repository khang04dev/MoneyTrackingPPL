export class LedgerClient {
  constructor() {
    this.worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    this.requests = new Map(); this.sequence = 0;
    this.worker.onmessage = ({ data }) => {
      const request = this.requests.get(data.id); if (!request) return;
      this.requests.delete(data.id);
      if (data.error) request.reject(new Error(data.error)); else request.resolve(data.result);
    };
    this.worker.onerror = (event) => {
      console.error('Database worker failed:', event.message);
      for (const request of this.requests.values()) request.reject(new Error('The database worker could not start. Check browser storage and reload.'));
      this.requests.clear();
    };
  }
  call(method, ...args) {
    return new Promise((resolve, reject) => {
      const id = ++this.sequence; this.requests.set(id, { resolve, reject });
      this.worker.postMessage({ id, method, args });
    });
  }
  close() { this.worker.terminate(); }
}
