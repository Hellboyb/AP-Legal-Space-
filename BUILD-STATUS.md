# Build and verification status (2026-12-18)

Included and checked in this environment:
- Project source, documentation, scripts and the public landing page are included.
- JavaScript syntax checks passed for server, services, browser app and tests.
- SQLite schema successfully executed in a temporary SQLite database.
- 14 HTML files parsed successfully.

Not verified here:
- `npm install` did not complete in this execution environment (package download timed out).
- Therefore the Express app's automated end-to-end test suite was not executed here.
- Android SDK/Gradle/Android Studio were not installed in this environment, so no signed APK was produced.
- No public hosting account, domain or Google OAuth client credentials were available to configure a live deployment.

Run `INSTALL.bat`, `TEST.bat`, and `BUILD-APK.bat` on your Windows PC to complete those environment-specific steps.


## Android minimum version
This update uses Capacitor 7.6.x (Android API 23 / Android 6.0 minimum). Test on an actual Android 6 device; the device WebView must be compatible.
