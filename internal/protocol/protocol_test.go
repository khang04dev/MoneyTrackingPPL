package protocol

import (
	"encoding/json"
	"os"
	"testing"
	"time"
)

func TestSharedFixtures(t *testing.T) {
	contents, err := os.ReadFile("../../protocol/fixtures.json")
	if err != nil {
		t.Fatal(err)
	}
	var fixtures struct {
		Now   int64                      `json:"now"`
		Base  map[string]json.RawMessage `json:"base"`
		Cases []struct {
			Name  string                     `json:"name"`
			Valid bool                       `json:"valid"`
			Patch map[string]json.RawMessage `json:"patch"`
		} `json:"cases"`
	}
	if err = json.Unmarshal(contents, &fixtures); err != nil {
		t.Fatal(err)
	}
	for _, fixture := range fixtures.Cases {
		t.Run(fixture.Name, func(t *testing.T) {
			value := map[string]json.RawMessage{}
			for k, v := range fixtures.Base {
				value[k] = v
			}
			for k, v := range fixture.Patch {
				value[k] = v
			}
			body, _ := json.Marshal(value)
			var op Operation
			if err = json.Unmarshal(body, &op); err != nil {
				t.Fatal(err)
			}
			err := op.Validate(time.UnixMilli(fixtures.Now))
			if (err == nil) != fixture.Valid {
				t.Fatalf("valid=%v, error=%v", fixture.Valid, err)
			}
		})
	}
}
