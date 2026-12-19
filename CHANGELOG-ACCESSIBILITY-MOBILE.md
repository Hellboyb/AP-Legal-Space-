# AP Legal Space — Readability, Messaging and Android compatibility update

## Included
- Text message composer clears immediately after the server accepts a message. The chat list refreshes without re-creating the active composer. Failed sends keep the draft for retry.
- Text size preference: Comfortable, Large (default), and Extra large. The setting is saved on each device.
- Larger navigation and form controls with stronger foreground contrast.
- Small persistent creator credit: Abinash Pati · 9938036602.
- Capacitor dependencies are on the 7.x line to target Android 6.0 / API 23 compatibility.

## Android 6 compatibility note
Capacitor 9 requires Android 8 / API 26. Capacitor 7 supports Android 6 / API 23, so this project pins the Capacitor 7 major line to meet the requested minimum. Its official extended-support window ended 8 December 2026; use this older line only if Android 6 is a firm requirement. The currently active Capacitor 8 line requires Android 7 / API 24. Final compatibility still depends on a compatible device WebView and must be tested on a real Android 6 phone.

## Build an APK on Windows
1. Install Node.js 22 LTS and Android Studio. In Android Studio > SDK Manager, install Android SDK Platform 35, Android SDK Build-Tools, and Android SDK Platform-Tools.
2. Extract this ZIP. Open the `aplegal` folder.
3. Double-click `BUILD-APK.bat`. It installs npm packages, adds the Android platform if needed, syncs web files, and opens Android Studio.
4. In Android Studio, choose Build > Generate Signed Bundle / APK > APK. Create a new signing key and keep the keystore and passwords private and backed up.
5. Build the release APK. Install it on a test phone first. Allow installation from that file manager/browser when Android prompts you.
6. To publish the download inside the website, copy the signed APK to `public/downloads/ap-legal-space.apk`, set `APK_VERSION`, `APK_RELEASE_DATE`, and `APK_MIN_ANDROID=Android 6.0 (API 23) or newer` on the server, then redeploy.

Do not send the signing keystore or passwords in chat or commit them to GitHub.
