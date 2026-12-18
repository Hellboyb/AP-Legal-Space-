@echo off
cd /d "%~dp0"
title AP Legal Space - Install
color 1F
echo.
echo  ==============================================
echo       AP LEGAL SPACE - FIRST TIME INSTALL
echo  ==============================================
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js was not found.
  echo Install the current Node.js LTS from https://nodejs.org/
  echo Then close and reopen this window and run INSTALL.bat again.
  pause
  exit /b 1
)
node -e "const [a,b]=process.versions.node.split('.').map(Number); if(a<22 || (a===22 && b<13)) process.exit(1)"
if errorlevel 1 (
  echo AP Legal Space requires Node.js 22.13 or newer. Node.js 26 LTS is recommended.
  echo Download it from https://nodejs.org/
  pause
  exit /b 1
)
echo Node version:
node -v
node scripts\prepare-env.mjs
if errorlevel 1 goto fail
echo.
echo Installing application packages. Internet connection required...
npm install
if errorlevel 1 goto fail
echo.
echo Installation completed.
echo Next: double-click START.bat
pause
exit /b 0
:fail
echo.
echo Installation did not finish. Copy the error shown above and ask for help.
pause
exit /b 1
