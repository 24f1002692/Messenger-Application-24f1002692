@echo off
setlocal
cd /d "%~dp0.."

set IMAGE=jerry2108064/messenger-app-backend:latest

echo [1/3] Building the prod image...
docker build --target prod -t %IMAGE% ./backend || goto :fail

echo [2/3] Starting the database and freeing port 3000...
docker compose stop backend >nul 2>&1
docker compose up -d --wait dev_db || goto :fail

echo [3/3] Starting the PROD image at http://localhost:3000
echo Press Ctrl+C to stop it.
echo.
docker rm -f messenger-backend-production >nul 2>&1
docker run --rm --name messenger-backend-production -p 3000:3000 -e DATABASE_URL=postgres://messenger:messenger@host.docker.internal:5433/messenger -e JWT_SECRET=local-only-secret-at-least-32-characters-long -e COOKIE_SECURE=false -e RATE_LIMIT_SIGNIN_MAX=1000 -e RATE_LIMIT_SIGNUP_MAX=1000 %IMAGE%
exit /b 0

:fail
echo Failed at the step shown above.
exit /b 1