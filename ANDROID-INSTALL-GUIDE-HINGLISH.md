# AP Legal Space Android APK — Windows guide

## Compatibility
This project uses Capacitor 7.6.x. Capacitor 7 supports Android 6.0 / API 23 and later. Capacitor 9 requires Android 8 / API 26, so do not upgrade this project back to Capacitor 9 if Android 6 support is required.

Support trade-off (checked 19 December 2026): Capacitor 7's official extended-support window ended on 8 December 2026. It is retained only to meet the requested Android 6 minimum. If you prefer a currently supported Capacitor line, Capacitor 8 is active but requires Android 7 / API 24 or later. In either case, an Android 6 phone needs a compatible updated Android System WebView / Chrome WebView. Test the release APK on an actual Android 6 device before advertising it as supported.

## PC par APK banane ke steps
1. Install Node.js 22 LTS and Android Studio.
2. Android Studio > More Actions > SDK Manager: install Android SDK Platform 35, Android SDK Build-Tools, and Android SDK Platform-Tools. Keep Android Studio's bundled JDK selected.
3. Extract the ZIP and open the `aplegal` folder. Double-click `BUILD-APK.bat`. This installs/updates npm packages, creates the Android project if missing, syncs the web app, and opens Android Studio.
4. Android Studio: Build > Generate Signed Bundle / APK > APK > Next. Choose Create new keystore, enter a strong password, and save the keystore in a safe private backup location. Never put the keystore or passwords into GitHub or chat.
5. Select release build and finish. Android Studio will show the APK location when the build completes.
6. Copy the APK to a phone using USB, Drive, or a private download link. On the phone, open the APK and allow Install unknown apps for that file manager/browser when prompted. Then install and open AP Legal Space.
7. The first screen already has the production server URL filled in. Sign in with the same AP Legal Space account as the website.

## Update an existing installed APK
Keep the same application ID (`com.aplegalspace.app`) and sign future APKs with the same keystore. Increase `versionCode` and `versionName` in the Android app's Gradle configuration before creating an update APK. If the keystore is lost, Android will not accept the new APK as an in-place update.

## Publish the APK in the website download page
After testing, copy the signed release APK to `public/downloads/ap-legal-space.apk`. Configure `APK_VERSION`, `APK_RELEASE_DATE`, and `APK_MIN_ANDROID=Android 6.0 (API 23) or newer` on Railway, then commit/push the APK and redeploy. Do not add the signing keystore to the repository.
