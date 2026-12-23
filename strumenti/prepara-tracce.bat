@echo off
where node >nul 2>nul
if errorlevel 1 (
  echo Serve Node.js: si installa da https://nodejs.org
  pause
  exit /b 1
)
node "%~dp0prepara-tracce.js"
pause
