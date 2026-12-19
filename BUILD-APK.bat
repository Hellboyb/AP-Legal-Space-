@echo off
cd /d "%~dp0"
title AP Legal Space - Android Build
color 17
echo.
echo  ==============================================
echo       AP LEGAL SPACE - ANDROID APK BUILDER
echo  ==============================================
echo.
where node >nul 2>nul || (echo Node.js is required. Install from https://nodejs.org/ & pause & exit /b 1)
echo Installing or updating npm packages for this project...
npm install
if errorlevel 1 goto fail
if not exist node_modules\@capacitor\android (echo Capacitor Android package missing. Run npm install first.& pause & exit /b 1)
if not exist android (echo Adding Android platform...& npx cap add android)
if errorlevel 1 goto fail
echo Syncing web application to Android project...
npx cap sync android
if errorlevel 1 goto fail
echo.
echo Opening Android Studio project...
npx cap open android
if errorlevel 1 goto fail
echo.
echo In Android Studio: Build ^> Generate Signed Bundle / APK ^> APK.
echo Create and safely back up your signing keystore. Do not share it.
echo After building, copy the signed APK to public\downloads\ap-legal-space.apk
echo Then the Download Center will show the real version and file size.
pause
exit /b 0
:fail
echo Android preparation failed. Check Node, Android Studio and SDK setup.
pause
exit /b 1
