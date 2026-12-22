@echo off
setlocal
cd /d "%~dp0.."

echo Starting the DEV stack at http://localhost:3000
echo Press Ctrl+C to stop it. Run "docker compose down" afterwards to remove the containers.
echo.
docker rm -f messenger-backend-production >nul 2>&1
docker compose up --build backend