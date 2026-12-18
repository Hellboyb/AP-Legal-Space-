# Features and status

## Included in source

- Login, registration and account profiles.
- Multi-user data ownership checks.
- Client and case CRUD.
- Documents: upload/download/delete, Google Drive and local development fallback.
- Internal sharing by registered lawyer email.
- Contacts and private one-to-one text messaging (polling refresh).
- Calendar events and tasks.
- AP Chat provider settings for Gemini/OpenAI with encrypted key storage.
- Data export of record metadata.
- Download Center and Capacitor Android configuration.

## Not included / future hardening

- Signed APK binary (must be built with Android Studio and your signing key).
- Public live hosting, DNS/domain and OAuth verification (requires owner accounts/configuration).
- End-to-end encrypted messaging, voice/video calling and real-time sockets.
- AI analysis of uploaded case PDFs, OCR, legal web research or verified legal citations.
- Full offline-first database sync / conflict resolution.
- Case collaboration roles, granular folder permissions, audit trail and document version history.
- Automated scheduled reminders, push notifications and native deep links.
- PostgreSQL migration, load testing, external security audit and legal compliance review.

These items are clearly separated so the included features are not confused with future work.
