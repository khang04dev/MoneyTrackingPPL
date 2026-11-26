export class GoogleAccount extends EventTarget {
  constructor(config) { super(); this.config = config; this.user = null; }
  async initialize() {
    if (!this.config.firebase?.apiKey || !this.config.firebase?.projectId) return;
    const firebase = await import('../vendor/firebase.mjs');
    this.sdk = firebase;
    this.auth = firebase.getAuth(firebase.initializeApp(this.config.firebase));
    await new Promise((resolve) => {
      firebase.onAuthStateChanged(this.auth, (user) => { this.user = user; this.dispatchEvent(new Event('change')); resolve(); });
    });
  }
  async signIn() {
    if (!this.auth) throw new Error('Google sign-in needs your Firebase project configuration. See the setup guide.');
    await this.sdk.signInWithPopup(this.auth, new this.sdk.GoogleAuthProvider());
  }
  async token() { if (!this.user) throw new Error('Sign in to resume sync.'); return this.user.getIdToken(); }
  async signOut() { if (this.auth) await this.sdk.signOut(this.auth); }
}
