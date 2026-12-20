@echo off
cd /d "%~dp0"

if not exist "node_modules\.bin\next.cmd" (
  echo Installing dependencies...
  call npm install
)

echo Starting Dhivya's SweetVerse on http://localhost:3000 ...
start "" http://localhost:3000
call npm run dev
