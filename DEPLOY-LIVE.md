# Live hosting (PC + phone sync)

The website and APK both call one Node API. To keep the same data on the office PC and court phone, this server must be reachable at one stable HTTPS URL and its data volume must persist.

## Docker deployment outline

1. Choose a host that supports Docker/Node 26 and persistent disk volumes. Do not use a static-only host.
2. Copy this project to the host and configure `.env` with strong secrets, Google OAuth Web client credentials, production `APP_BASE_URL`, `GOOGLE_REDIRECT_URI`, and `APP_ORIGINS`.
3. Set `LOCAL_FILE_STORAGE=false` and `REQUIRE_GOOGLE_DRIVE=true` for production so uploads require the lawyer's connected Google Drive.
4. Attach persistent storage to `/app/data`.
5. Run `docker compose up -d --build`.
6. Put a TLS reverse proxy (Caddy, Nginx or provider ingress) in front of port 3000. Use HTTPS before users sign in or connect Drive.
7. Set the exact HTTPS redirect URI in Google Cloud OAuth settings and test with two separate Google accounts.
8. Build the Android APK to point to the same HTTPS server.

`docker-compose.yml` exposes port 3000 directly for development/private network use. Do not expose it publicly without HTTPS and a firewall/reverse proxy. Persist `/app/data`; losing it means losing app accounts/metadata.

## Important free-plan warning

No specific hosting provider or forever-free plan is included. A free service may sleep, cap traffic, or erase ephemeral files. The Drive document files remain in each user's Drive, but AP Legal Space account/case metadata and messages require the server database to remain available and backed up.
