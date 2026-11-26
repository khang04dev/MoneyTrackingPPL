package auth

import (
	"context"
	"errors"
	firebase "firebase.google.com/go/v4"
	firebaseauth "firebase.google.com/go/v4/auth"
)

type Firebase struct{ client *firebaseauth.Client }

func New(ctx context.Context, projectID string) (*Firebase, error) {
	app, err := firebase.NewApp(ctx, &firebase.Config{ProjectID: projectID})
	if err != nil {
		return nil, err
	}
	client, err := app.Auth(ctx)
	if err != nil {
		return nil, err
	}
	return &Firebase{client}, nil
}
func (f *Firebase) Verify(ctx context.Context, bearer string) (string, error) {
	token, err := f.client.VerifyIDTokenAndCheckRevoked(ctx, bearer)
	if err != nil {
		return "", err
	}
	if token.UID == "" {
		return "", errors.New("missing user identity")
	}
	return token.UID, nil
}
