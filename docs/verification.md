# Implementation verification — 27 November 2026

The desktop implementation was checked on Windows with Node 24.21.0, Go 1.27.1, and a separate PostgreSQL 18 cluster. These checks use synthetic data. Existing user edits to the ANTLR pipeline were preserved and included in the working implementation.

| Check | Result |
| --- | --- |
| JavaScript tests | 33 passed: original grammar/calculation behavior, shared protocol fixtures, migration, transactional rollback, independent/same-field edits, open-form conflicts, delete/restore ordering, backup reconstruction, account isolation, and transport retry after lost acknowledgement |
| Browser flows | 12 passed across Chromium, installed Edge, and Firefox: personal/sample isolation, SQLite persistence, cached offline reload, offline chat/entry, tab ownership/retry, delete/restore, backup download/import, and one-time legacy migration |
| Full browser restart | 3 passed across Chromium, Edge, and Firefox: close the entire browser process, reopen the same profile offline, and verify saved personal data and ledger selection |
| Go tests | Passed with a real disposable PostgreSQL 18 database, including 601 operations from concurrent uploads, idempotent retry, changed-content ID rejection, owner isolation, fixed checkpoint pages, catch-up after checkpoint creation, cursor pagination, and future-cursor rejection |
| Backup restore smoke test | `pg_dump` of a seeded synthetic ledger, `pg_restore` into a separate new database, then verification of the preserved ledger head and operation count passed |
| Build and Go static checks | Static web build, `go build ./cmd/sync-server`, `go vet ./...`, and whitespace checks passed |
| Browser dependencies | Production npm audit reported zero vulnerabilities |

Browser screenshots were visually inspected at a 1440×1000 desktop viewport. OPFS in the tested Windows WebKit runtime failed even in a persistent profile with “Backend does not support this operation.” Windows WebKit is therefore excluded from the default passing suite. Real Safari on macOS has not been verified. WebKit testing on other platforms uses persistent contexts because Playwright's ephemeral WebKit contexts do not support OPFS.

Real Google sign-in, Firebase revocation checks against a configured project, production HTTPS/CORS, and synchronization between two real Google-connected devices require deployment configuration. The Firebase integration compiles and request ownership/authentication boundaries are tested with injected test identities; the production entrypoint has no development-authentication bypass. No Firebase project, cloud database, hosting subscription, scheduled production backups, or native mobile app was provisioned.

The Docker configuration is supplied for deployment. Its image build/run needs a working Docker engine; the local Docker CLI was available but its engine was not running. PostgreSQL verification used native installed binaries instead.
