@echo off
cd /d "%~dp0"
echo Starting Dhivya's SweetVerse on http://localhost:5173 ...
start "" http://localhost:5173
call npm run dev
