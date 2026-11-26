package server

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"log/slog"
	"net/http"
	"strings"
	"time"

	"pocketledger/internal/protocol"
	"pocketledger/internal/store"
)

type Authenticator interface {
	Verify(context.Context, string) (string, error)
}
type Store interface {
	Sync(context.Context, string, protocol.Request) (protocol.Response, error)
}
type CheckpointStore interface {
	Checkpoint(context.Context, string, protocol.Request) (protocol.Response, error)
}
type Server struct {
	Auth    Authenticator
	Store   Store
	Origins map[string]bool
}

func write(w http.ResponseWriter, code int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	json.NewEncoder(w).Encode(body)
}
func failure(w http.ResponseWriter, code int, message string) {
	write(w, code, map[string]string{"error": message})
}
func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	origin := r.Header.Get("Origin")
	if origin != "" {
		w.Header().Set("Vary", "Origin")
		if !s.Origins[origin] {
			failure(w, 403, "origin is not allowed")
			return
		}
		w.Header().Set("Access-Control-Allow-Origin", origin)
		w.Header().Set("Access-Control-Allow-Methods", "POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Authorization, Content-Type")
	}
	if r.Method == http.MethodOptions {
		w.WriteHeader(204)
		return
	}
	if r.URL.Path == "/healthz" && r.Method == http.MethodGet {
		write(w, 200, map[string]string{"status": "ok"})
		return
	}
	if r.URL.Path != "/v1/sync" && r.URL.Path != "/v1/checkpoint" {
		failure(w, 404, "not found")
		return
	}
	if r.Method != http.MethodPost {
		w.Header().Set("Allow", "POST")
		failure(w, 405, "use POST")
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 15*time.Second)
	defer cancel()
	authorization := r.Header.Get("Authorization")
	if !strings.HasPrefix(authorization, "Bearer ") {
		failure(w, 401, "sign in to sync")
		return
	}
	owner, err := s.Auth.Verify(ctx, strings.TrimPrefix(authorization, "Bearer "))
	if err != nil || owner == "" {
		failure(w, 401, "sign-in is invalid, expired, or revoked")
		return
	}
	if strings.Split(r.Header.Get("Content-Type"), ";")[0] != "application/json" {
		failure(w, 415, "use application/json")
		return
	}
	r.Body = http.MaxBytesReader(w, r.Body, 1024*1024)
	decoder := json.NewDecoder(r.Body)
	decoder.DisallowUnknownFields()
	var request protocol.Request
	if err = decoder.Decode(&request); err != nil {
		failure(w, 400, "invalid sync request")
		return
	}
	if err = decoder.Decode(new(any)); !errors.Is(err, io.EOF) {
		failure(w, 400, "request must contain one JSON object")
		return
	}
	if err = request.Validate(time.Now()); err != nil {
		failure(w, 400, err.Error())
		return
	}
	var result protocol.Response
	if r.URL.Path == "/v1/checkpoint" {
		if len(request.Operations) > 0 {
			failure(w, 400, "checkpoints cannot upload changes")
			return
		}
		checkpoint, ok := s.Store.(CheckpointStore)
		if !ok {
			failure(w, 503, "checkpoints unavailable")
			return
		}
		result, err = checkpoint.Checkpoint(ctx, owner, request)
	} else {
		if request.Through != "" {
			failure(w, 400, "through is only valid for checkpoints")
			return
		}
		result, err = s.Store.Sync(ctx, owner, request)
	}
	if err != nil {
		if errors.Is(err, store.ErrCursor) || errors.Is(err, store.ErrOperation) || errors.Is(err, store.ErrCapacity) {
			failure(w, 409, err.Error())
			return
		}
		slog.Error("sync failed", "error", err)
		failure(w, 503, "sync storage unavailable; your pending changes are safe on this device")
		return
	}
	write(w, 200, result)
}
