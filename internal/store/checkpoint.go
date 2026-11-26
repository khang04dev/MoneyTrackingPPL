package store

import (
	"context"
	"encoding/json"
	"errors"
	"strconv"

	"github.com/jackc/pgx/v5"
	"pocketledger/internal/protocol"
)

// Checkpoint pages share a fixed high-water cursor. History is retained, so
// pages remain valid across connections and concurrent uploads without pinning
// a database transaction open between HTTP requests.
func (s *Postgres) Checkpoint(ctx context.Context, owner string, request protocol.Request) (protocol.Response, error) {
	result := protocol.Response{Protocol: 1, Cursor: request.Cursor, Acknowledged: []string{}, Changes: []protocol.Operation{}}
	tx, err := s.Pool.BeginTx(ctx, pgx.TxOptions{IsoLevel: pgx.RepeatableRead, AccessMode: pgx.ReadOnly})
	if err != nil {
		return result, err
	}
	defer tx.Rollback(ctx)
	var head int64
	err = tx.QueryRow(ctx, "SELECT head FROM ledger_heads WHERE owner=$1 AND ledger_id=$2", owner, request.LedgerID).Scan(&head)
	if err != nil && !errors.Is(err, pgx.ErrNoRows) {
		return result, err
	}
	through := head
	if request.Through != "" {
		through, _ = strconv.ParseInt(request.Through, 10, 64)
	}
	cursor, _ := strconv.ParseInt(request.Cursor, 10, 64)
	if through > head || cursor > through {
		return result, ErrCursor
	}
	result.Through = strconv.FormatInt(through, 10)
	rows, err := tx.Query(ctx, "SELECT sequence,body FROM ledger_changes WHERE owner=$1 AND ledger_id=$2 AND sequence>$3 AND sequence<=$4 ORDER BY sequence LIMIT $5", owner, request.LedgerID, cursor, through, protocol.PageSize)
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
			return result, err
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
	result.HasMore = last < through
	if len(result.Changes) == 0 && result.HasMore {
		return result, errors.New("checkpoint history is incomplete")
	}
	if err = tx.Commit(ctx); err != nil {
		return result, err
	}
	return result, nil
}
