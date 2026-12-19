# AP Legal Space — Complete source project (v1.0.0)

AP Legal Space is a multi-user legal-practice workspace with a responsive desktop web app, mobile-first interface, personal Google Drive document storage, a contacts/messages area, calendar/tasks, optional BYO-key AP Chat, and a Capacitor Android wrapper.

## Important delivery status

This ZIP contains the **complete application source and local run/build scripts**. It does **not** contain a signed APK binary or a live public hosting account. The APK is built on your Windows PC with Android Studio using `BUILD-APK.bat`, then signed and copied into `public/downloads/ap-legal-space.apk`. The Download Center automatically detects the file and shows its actual size.

Google Drive needs OAuth credentials from a Google Cloud project. The app never asks a lawyer for their Google password. Every lawyer signs into AP Legal Space and authorizes Google on Google's own consent page; Drive tokens are encrypted server-side. Google can require OAuth verification before general public distribution.

## What works in this source

- Account registration, login, password change, profile update, first account becomes admin.
- Separate user-owned clients, cases/matters, tasks and calendar events.
- Case/client document upload, download and deletion.
- Per-lawyer Google Drive connection; app creates `My Drive/AP Legal Space` and client/case folders, then uploads files into the connecting lawyer's Drive.
- Local file-storage fallback for development only (controlled by `.env`).
- Lawyer contacts by registered email, private one-to-one text conversations, internal document sharing.
- AP Chat with the user's own Gemini or OpenAI key (encrypted at rest; model configurable).
- Data export ZIP containing records, conversation history and accessible owned documents; a JSON record snapshot can also be written to each lawyer's Drive.
- Download Center for PC web access and published Android APK.
- Show / Hide controls for sign-in, account creation, password change and AI API-key fields.
- Basic app preferences for light/dark/system appearance, default opening page, compact layout and reduced motion. These preferences are stored locally on each browser/device.
- PWA shell and Capacitor Android project configuration.

## Quick start on Windows

1. Extract this folder to `D:\aplegal` (or another folder).
2. Install **Node.js 26 LTS** from <https://nodejs.org/>. Node 22.13+ is required because the app uses Node's built-in SQLite module; Node 26 LTS is recommended.
3. Double-click `INSTALL.bat` once. It creates `.env` and installs packages.
4. Double-click `START.bat`.
5. Open <http://localhost:3000>.
6. Create your account. Only the exact email set in `ADMIN_EMAIL` receives the admin role; leave it blank if no admin access is needed. Set it before creating that account.

The local setup uses SQLite metadata and local upload fallback until Google Drive is connected. It is for evaluation and development; it is not an internet-accessible shared service by itself.

## Make Google Drive work for every lawyer

Read `START-HERE-HINGLISH.md` and `GOOGLE-DRIVE-SETUP.md`. You create one Google Cloud OAuth Web client for the app, put its client ID and secret in the **server** `.env`, and enable Google Drive API. Each lawyer then authorizes their own Google account inside Settings. Do not put OAuth client secrets, AI keys or refresh tokens in frontend code or a public repository.

The app uses the narrow `drive.file` scope and creates/manages files created by this application. It does not request unrestricted access to every file already in a lawyer's Drive.

## Website and cross-device synchronization

For PC and phone to show the same data while the PC is not running, host this Node server at one stable HTTPS address with persistent storage for the SQLite database (or migrate to managed PostgreSQL before substantial production use). The website and Android APK must point to that same server. A static-only host such as GitHub Pages/Cloudflare Pages cannot run this Node backend. A free-tier host may sleep, delete ephemeral data or impose quotas; check the host's current terms before entrusting case records.

When hosted, set:

- `NODE_ENV=production`
- `APP_BASE_URL=https://your-domain.example`
- `GOOGLE_REDIRECT_URI=https://your-domain.example/api/drive/callback`
- `APP_ORIGINS=https://your-domain.example,https://localhost,capacitor://localhost,ionic://localhost`
- strong unique `JWT_SECRET` and `ENCRYPTION_KEY`
- `LOCAL_FILE_STORAGE=false`
- `REQUIRE_GOOGLE_DRIVE=true`
- persistent `DB_PATH` and `UPLOAD_DIR` volumes

Use HTTPS. Back up the database and keep the host running. The server stores account/case metadata centrally so it can synchronize across devices; documents can be stored in each lawyer's own Drive. The PC export ZIP includes owned documents the server can access plus metadata. Drive backup saves a JSON record snapshot in the user's own Drive; it is not a complete restore mechanism.

## Build the Android APK

1. Install Android Studio and Android SDK Platform 35 plus Build-Tools and Platform-Tools; the JDK bundled with Android Studio is sufficient. The current Capacitor 7 line targets Android 6.0 / API 23 minimum.
2. Host the backend and know its HTTPS URL, or use your LAN URL for local device testing. Open AP Legal Space in the Android app and set the server URL on the sign-in page or Settings.
3. Run `BUILD-APK.bat`. It adds/synchronizes the Capacitor Android platform and opens Android Studio.
4. In Android Studio choose **Build → Generate Signed Bundle / APK → APK**. Create a signing keystore and store it somewhere safe. Anyone with the keystore can publish updates under that app identity.
5. Copy your signed release APK to `public/downloads/ap-legal-space.apk`.
6. Update `APK_VERSION`, `APK_RELEASE_DATE` and `APK_MIN_ANDROID` in `.env`, restart the server, then visit the Download Center.

The generated app is a native Android shell around the same frontend. The backend still needs to be online for login, case synchronization and cloud documents. The Android app is not an offline copy of the database.

## Testing

Run `TEST.bat` or `npm test`. The included tests verify health, registration, data isolation, and core record creation. Also use the manual checklist in `TESTING-CHECKLIST.md` before production use.

## Security and legal-data caution

This is a functional source release, not a security-audited legal records platform. Before using real confidential client material, conduct an independent security review, test Google OAuth with multiple accounts, use a persistent HTTPS host, configure backups/retention, review privacy policy/terms, add audit logging and consider stronger session storage/rotation. JWTs are stored in browser local storage in this release, so XSS hardening and a security review are especially important. No end-to-end encryption is implemented. AI responses are not legal advice and citations are not automatically verified.

See `SECURITY-AND-HOSTING.md` for the deployment and risk checklist.


### Messaging media uploads

Audio and video can be shared in private one-to-one chats. Set `MAX_MEDIA_UPLOAD_MB` on the server to control the per-file limit (default 50 MB). Media is stored in the sender's connected Google Drive and shared with the conversation partner; alternatively, explicitly enable local storage only on a suitable self-hosted deployment.
