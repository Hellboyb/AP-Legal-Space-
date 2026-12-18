# Architecture

```text
Desktop browser / Mobile browser / Capacitor Android APK
                     |
              HTTPS Node API
                     |
        +------------+-------------+
        |                          |
  Central SQL database       Google OAuth / Drive API
  accounts + metadata        per-lawyer refresh token
  clients / cases / tasks    AP Legal Space Drive folder
  calendar / messages        case document binaries
        |
   PC/mobile sync
```

The frontend is a small SPA shell that loads separate HTML page fragments from `public/pages/`, all styled by one shared `public/styles.css` and behavior in `public/app.js`. The Node API enforces per-user ownership. Capacitor wraps the same `public/` frontend for Android; the Android install must be configured to point at the same HTTPS API server as the website.

## Main API areas

- `/api/auth/*` — register, sign in, current user, profile, password
- `/api/drive/*` — connection status, OAuth connection, disconnect
- `/api/clients`, `/api/cases` — private client and matter records
- `/api/documents/*` — upload, download, delete, share
- `/api/contacts`, `/api/messages/*` — lawyer contacts and conversations
- `/api/tasks`, `/api/events` — follow-up tasks and calendar events
- `/api/ai/*` — encrypted bring-your-own-key settings and chat
- `/api/dashboard`, `/api/export`, `/api/download-center`
