@echo off
setlocal
cd /d "%~dp0..\frontend"

set IMAGE=messenger-frontend:prod

echo [1/2] Building the prod image...
docker build --target prod --build-arg VITE_API_URL=http://localhost:3000 -t %IMAGE% . || goto :fail

echo [2/2] Starting the PROD image container at http://localhost:8080
echo Press Ctrl+C to stop it.
echo.
docker rm -f messenger-frontend-production >nul 2>&1
docker run --rm --name messenger-frontend-production -p 8080:8080 %IMAGE%
exit /b 0

:fail
echo Failed at the step shown above.
exit /b 1