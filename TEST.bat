@echo off
cd /d "%~dp0"
if not exist node_modules (echo Run INSTALL.bat first.& pause & exit /b 1)
npm test
pause
