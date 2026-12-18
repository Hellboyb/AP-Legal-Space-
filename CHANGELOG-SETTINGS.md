# AP Legal Space — Settings update

## Included in this update

- Added Show / Hide controls to sign-in, registration, change-password, and AI API-key password fields.
- Added Basic App Preferences in Settings:
  - Appearance: Use device setting, Light, or Dark.
  - Default opening page after sign-in: Dashboard, Clients, Cases & matters, Calendar & hearings, or Tasks.
  - Compact layout.
  - Reduced motion.
- Preferences are saved in the current browser/device using local storage. They do not modify account records or sync to other devices.
- Existing account profile, password change, Google Drive, AI provider, data export/backup, and server address settings are retained.
- Retained the AP Legal Space Railway allowed-origin configuration and Android 6.0/API 23 minimum-OS metadata from the previous source package.

## Deployment

1. Back up the current GitHub repository before replacing files.
2. Extract this ZIP and push the contents of the `aplegal` folder to the connected GitHub repository.
3. Let Railway deploy the new commit.
4. Open the live site and sign in.
5. Open Settings and test each preference, then test Show on the login and password fields.

## Validation notes

- `public/app.js` passes `node --check`.
- The full automated server test suite could not run in this packaging environment because project dependencies (starting with `dotenv`) are not installed here. Run `npm install` and then `npm test` in the project folder on the deployment/build machine.
- The Android minimum OS shown in the Download Center is a metadata/configuration target. A signed APK must still be built and tested on Android 6.0/API 23 devices before claiming device compatibility.
