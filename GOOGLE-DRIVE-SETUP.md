# Google Drive OAuth setup

The app uses server-side OAuth 2.0 with offline access so it can upload to each signed-in lawyer's own Google Drive. Refresh tokens are encrypted in the database with AES-256-GCM.

## Google Cloud setup

1. Create/select a Google Cloud project.
2. Enable **Google Drive API**.
3. Configure Google Auth Platform: branding, audience, support/contact email and data access.
4. Create an OAuth 2.0 Client ID of type **Web application**.
5. Add authorized redirect URI matching `.env` exactly:
   - Local: `http://localhost:3000/api/drive/callback`
   - Hosted: `https://YOUR_DOMAIN/api/drive/callback`
6. Put the Client ID and Client Secret in the Node server `.env` only.
7. Restart server and test Settings → Connect Google Drive.

## Scope and folder behavior

Requested scopes: `openid`, `email`, `profile`, and `https://www.googleapis.com/auth/drive.file`. This narrow Drive scope is designed for files created/opened by the app. On first successful connection, the app creates `My Drive/AP Legal Space`. Client and case folders are created below it as needed. The app does not ask the user for their Google password.

Google OAuth refresh-token behavior: the app requests `access_type=offline` and `prompt=consent`. Tokens are stored encrypted; if the user disconnects, the server attempts to revoke the refresh token and removes its stored token record.

## Public distribution

For public use outside a private Workspace organization, configure an External audience, complete the required app information and follow Google's verification requirements for the scopes and audience. During testing, add intended test users to the OAuth consent configuration. Do not tell users to bypass warnings from an app they do not recognize.

Official documentation:
- OAuth 2.0 web server flow: https://developers.google.com/identity/protocols/oauth2/web-server
- Drive API scopes: https://developers.google.com/workspace/drive/api/guides/api-specific-auth
- Drive file creation: https://developers.google.com/workspace/drive/api/guides/create-file
