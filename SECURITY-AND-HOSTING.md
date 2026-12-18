# Security, hosting and production checklist

## Hosting requirements

AP Legal Space is a Node.js application. A static host alone cannot run `server/index.js`. Host the Node server at one stable HTTPS URL and configure the PC website and Android app to use that URL. The server needs a persistent volume for `data/ap-legal-space.sqlite` (or a managed relational DB migration) and any local uploads. Do not use an ephemeral filesystem for the database.

The app uses each lawyer's own Google Drive for new cloud document uploads when connected. The app's client/case/task/calendar metadata is in the central server database to support cross-device synchronization. For production scale, migrate SQLite to PostgreSQL and add tested backups, restore drills and database migrations.

No public hosting provider is promised to be permanently free. Free plans can sleep, have quotas or remove ephemeral storage. Check current plan limits before use.

## Current security controls

- Passwords hashed using bcrypt.
- Authenticated API routes require a signed, expiring JWT.
- Rate limiting on register/login endpoints.
- Per-user ownership checks for clients, cases, documents, tasks and events.
- Contact/conversation membership checks.
- Google refresh tokens and AI provider keys encrypted at rest using AES-256-GCM.
- Google Drive scope is narrowed to `drive.file`.
- Helmet security headers and allow-listed API origins.
- File uploads have size limit and are stored in user folders / user Drive.

## Before real confidential client material

This release is **not security audited** and is not yet a complete compliance-ready legal records system. Complete these items before production:

1. Replace localStorage JWT persistence with hardened HttpOnly/Secure/SameSite cookies for web and secure native token storage for Android; add token rotation/revocation.
2. Add independent penetration test, XSS/CSRF review, dependency scanning and server hardening.
3. Add immutable audit logs for access, changes, downloads, sharing and deletion.
4. Add admin/user lifecycle, account deletion, retention and consent flows.
5. Add document malware scanning, DLP policy, and stronger file-type validation.
6. Add database encryption/managed encryption at rest, encrypted backups, restore tests and disaster recovery.
7. Use PostgreSQL for multi-instance/production scale; SQLite is for local/small single-instance deployments.
8. Add formal privacy policy, terms, support contact and Google OAuth verification before inviting the public.
9. Evaluate Indian privacy, professional confidentiality and client-data obligations with a qualified professional.
10. Verify Google Drive permissions on two or more accounts, including disconnect/reconnect and quota exhaustion.

## Data boundaries

- Lawyers' document binaries: user's own Google Drive when connected.
- App metadata (account profile, client/case records, tasks, calendar, messages, document metadata): server database.
- Local development document fallback: `data/uploads`; this stays on that server and is not personal Drive storage.
- AI provider keys: encrypted in server database. Provider usage is billed by the provider where applicable.

## Android signing

The signed APK is tied to its signing keystore. Protect the keystore, alias and password. If lost, publishing updates under the same signing identity may not be possible. Never commit the keystore to source control or include it in a public ZIP.
