@echo off
cd /d "%~dp0"
title AP Legal Space
color 17
if not exist node_modules (echo Run INSTALL.bat first.& pause & exit /b 1)
if not exist .env (echo .env missing. Run INSTALL.bat first.& pause & exit /b 1)
echo Starting AP Legal Space...
start "AP Legal Space" cmd /c "timeout /t 2 >nul & start http://localhost:3000"
npm start
pause
