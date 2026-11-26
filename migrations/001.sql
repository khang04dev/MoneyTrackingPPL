CREATE TABLE IF NOT EXISTS ledger_schema(version integer PRIMARY KEY);
CREATE TABLE IF NOT EXISTS ledger_heads (
  owner text NOT NULL,
  ledger_id text NOT NULL,
  head bigint NOT NULL DEFAULT 0 CHECK(head >= 0),
  PRIMARY KEY(owner, ledger_id)
);
CREATE TABLE IF NOT EXISTS ledger_records (
  owner text NOT NULL,
  ledger_id text NOT NULL,
  record_id text NOT NULL,
  PRIMARY KEY(owner, ledger_id, record_id),
  FOREIGN KEY(owner, ledger_id) REFERENCES ledger_heads(owner, ledger_id)
);
CREATE TABLE IF NOT EXISTS ledger_changes (
  owner text NOT NULL,
  ledger_id text NOT NULL,
  sequence bigint NOT NULL,
  operation_id text NOT NULL,
  body jsonb NOT NULL,
  committed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(owner, ledger_id, sequence),
  UNIQUE(owner, ledger_id, operation_id),
  FOREIGN KEY(owner, ledger_id) REFERENCES ledger_heads(owner, ledger_id)
);
INSERT INTO ledger_schema(version) VALUES(1) ON CONFLICT DO NOTHING;
