@echo off
setlocal
cd /d "%~dp0.."

echo Starting the frontend DEV container at http://localhost:5173
echo Press Ctrl+C to stop it.
echo.
docker compose up --build frontend