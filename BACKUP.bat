@echo off
cd /d "%~dp0"
echo SQLite data file: %CD%\data\ap-legal-space.sqlite
echo Local upload folder: %CD%\data\uploads
echo Copy the whole data folder while the server is stopped.
echo For user files stored in Google Drive, back up the users' own Drive accounts as well.
pause
