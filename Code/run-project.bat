@echo off
cd /d "%~dp0"
echo Starting Dhivya's SweetVerse on http://localhost:3000 ...
start "" http://localhost:3000
call npm run dev
