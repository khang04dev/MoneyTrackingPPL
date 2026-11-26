package store

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"strconv"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
	"pocketledger/internal/protocol"
	"pocketledger/migrations"
)

var ErrCursor = errors.New("cursor is ahead of server history; preserve a backup and contact the service operator")
var ErrOperation = errors.New("an operation ID was reused with different contents")
var ErrCapacity = errors.New("ledger has reached 100,000 records")

type Postgres struct{ Pool *pgxpool.Pool }

func (s *Postgres) Migrate(ctx context.Context) error {
	tx, err := s.Pool.Begin(ctx)
	if err != nil {
		return err
	}
	defer tx.Rollback(ctx)
	if _, err = tx.Exec(ctx, "SELECT pg_advisory_xact_lock(783019251)"); err != nil {
		return err
	}
	if _, err = tx.Exec(ctx, migrations.Schema); err != nil {
		return err
	}
	var maxVersion int
	if err = tx.QueryRow(ctx, "SELECT max(version) FROM ledger_schema").Scan(&maxVersion); err != nil {
		return err
	}
	if maxVersion > 1 {
		return errors.New("database schema needs a newer sync server")
	}
	return tx.Commit(ctx)
}

func (s *Postgres) Sync(ctx context.Context, owner string, request protocol.Request) (protocol.Response, error) {
	result := protocol.Response{Protocol: 1, Cursor: request.Cursor, Acknowledged: []string{}, Changes: []protocol.Operation{}}
	tx, err := s.Pool.BeginTx(ctx, pgx.TxOptions{IsoLevel: pgx.ReadCommitted})
	if err != nil {
		return result, err
	}
	defer tx.Rollback(ctx)
	if _, err = tx.Exec(ctx, "INSERT INTO ledger_heads(owner,ledger_id) VALUES($1,$2) ON CONFLICT DO NOTHING", owner, request.LedgerID); err != nil {
		return result, err
	}
	// Allocate cursor values under the per-owner ledger lock. A later committed
	// upload cannot receive a sequence below an already returned cursor.
	var head int64
	if err = tx.QueryRow(ctx, "SELECT head FROM ledger_heads WHERE owner=$1 AND ledger_id=$2 FOR UPDATE", owner, request.LedgerID).Scan(&head); err != nil {
		return result, err
	}
	cursor, _ := strconv.ParseInt(request.Cursor, 10, 64)
	if cursor > head {
		return result, ErrCursor
	}
	for _, op := range request.Operations {
		body, err := json.Marshal(op)
		if err != nil {
			return result, err
		}
		var same bool
		err = tx.QueryRow(ctx, "SELECT body=$4::jsonb FROM ledger_changes WHERE owner=$1 AND ledger_id=$2 AND operation_id=$3", owner, request.LedgerID, op.ID, body).Scan(&same)
		if err == nil {
			if !same {
				return result, ErrOperation
			}
			result.Acknowledged = append(result.Acknowledged, op.ID)
			continue
		}
		if !errors.Is(err, pgx.ErrNoRows) {
			return result, err
		}
		tag, err := tx.Exec(ctx, "INSERT INTO ledger_records VALUES($1,$2,$3) ON CONFLICT DO NOTHING", owner, request.LedgerID, op.RecordID)
		if err != nil {
			return result, err
		}
		if tag.RowsAffected() > 0 {
			var count int
			if err = tx.QueryRow(ctx, "SELECT count(*) FROM ledger_records WHERE owner=$1 AND ledger_id=$2", owner, request.LedgerID).Scan(&count); err != nil {
				return result, err
			}
			if count > 100000 {
				return result, ErrCapacity
			}
		}
		head++
		if _, err = tx.Exec(ctx, "INSERT INTO ledger_changes(owner,ledger_id,sequence,operation_id,body) VALUES($1,$2,$3,$4,$5)", owner, request.LedgerID, head, op.ID, body); err != nil {
			return result, err
		}
		result.Acknowledged = append(result.Acknowledged, op.ID)
	}
	if _, err = tx.Exec(ctx, "UPDATE ledger_heads SET head=$3 WHERE owner=$1 AND ledger_id=$2", owner, request.LedgerID, head); err != nil {
		return result, err
	}
	rows, err := tx.Query(ctx, "SELECT sequence,body FROM ledger_changes WHERE owner=$1 AND ledger_id=$2 AND sequence>$3 ORDER BY sequence LIMIT $4", owner, request.LedgerID, cursor, protocol.PageSize)
	if err != nil {
		return result, err
	}
	for rows.Next() {
		var sequence int64
		var body []byte
		var op protocol.Operation
		if err = rows.Scan(&sequence, &body); err != nil {
			rows.Close()
			return result, err
		}
		if err = json.Unmarshal(body, &op); err != nil {
			rows.Close()
			return result, fmt.Errorf("damaged operation: %w", err)
		}
		result.Changes = append(result.Changes, op)
		result.Cursor = strconv.FormatInt(sequence, 10)
	}
	err = rows.Err()
	rows.Close()
	if err != nil {
		return result, err
	}
	last, _ := strconv.ParseInt(result.Cursor, 10, 64)
	result.HasMore = last < head
	if err = tx.Commit(ctx); err != nil {
		return protocol.Response{}, err
	}
	return result, nil
}
