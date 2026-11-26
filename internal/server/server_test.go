package server

import (
	"context"
	"encoding/json"
	"errors"
	"net/http/httptest"
	"pocketledger/internal/protocol"
	"strings"
	"testing"
)

type fakeAuth struct{}

func (fakeAuth) Verify(_ context.Context, token string) (string, error) {
	if token == "alice" || token == "bob" {
		return token, nil
	}
	return "", errors.New("bad token")
}

type fakeStore struct {
	owner string
	calls int
}

func (s *fakeStore) Sync(_ context.Context, owner string, r protocol.Request) (protocol.Response, error) {
	s.owner = owner
	s.calls++
	return protocol.Response{Protocol: 1, Cursor: r.Cursor, Acknowledged: []string{}, Changes: []protocol.Operation{}}, nil
}
func TestIdentityAndRequestBoundaries(t *testing.T) {
	storage := &fakeStore{}
	app := &Server{Auth: fakeAuth{}, Store: storage, Origins: map[string]bool{"https://ledger.test": true}}
	cases := []struct {
		name, token, body, origin string
		status                    int
	}{
		{"missing token", "", `{"protocol":1,"ledgerId":"main","cursor":"0","operations":[]}`, "", 401},
		{"wrong token", "invalid", `{}`, "", 401},
		{"invalid protocol", "alice", `{"protocol":2,"ledgerId":"main","cursor":"0","operations":[]}`, "", 400},
		{"forged owner rejected", "alice", `{"owner":"bob","protocol":1,"ledgerId":"main","cursor":"0","operations":[]}`, "", 400},
		{"unlisted origin", "alice", `{}`, "https://evil.test", 403},
		{"valid alice", "alice", `{"protocol":1,"ledgerId":"main","cursor":"0","operations":[]}`, "https://ledger.test", 200},
		{"valid bob", "bob", `{"protocol":1,"ledgerId":"main","cursor":"0","operations":[]}`, "", 200},
		{"trailing body", "alice", `{"protocol":1,"ledgerId":"main","cursor":"0","operations":[]} {}`, "", 400},
	}
	for _, c := range cases {
		t.Run(c.name, func(t *testing.T) {
			request := httptest.NewRequest("POST", "/v1/sync", strings.NewReader(c.body))
			request.Header.Set("Content-Type", "application/json")
			if c.token != "" {
				request.Header.Set("Authorization", "Bearer "+c.token)
			}
			if c.origin != "" {
				request.Header.Set("Origin", c.origin)
			}
			response := httptest.NewRecorder()
			app.ServeHTTP(response, request)
			if response.Code != c.status {
				t.Fatalf("status=%d body=%s", response.Code, response.Body.String())
			}
			if c.status == 200 {
				if storage.owner != c.token {
					t.Fatal("owner was not taken from verified identity")
				}
				var result protocol.Response
				if json.Unmarshal(response.Body.Bytes(), &result) != nil {
					t.Fatal("invalid response")
				}
			}
		})
	}
	if storage.calls != 2 {
		t.Fatalf("invalid requests reached storage: %d", storage.calls)
	}
}
