@echo off
REM By default a .bat file prints every command before running it.
REM echo off turns that off, so you only see the output you want.
setlocal
cd /d "%~dp0.."
REM using .. move one folder up from Messenger-App/scripts to root

echo [1/3] Starting the Database...
docker compose up -d --wait dev_db || goto:fail
REM The line starts the database container and jumps to the error handler if that fails.

echo [2/3] Checking the test Database...
docker compose exec -T dev_db psql -U messenger -d messenger -tAc "SELECT 1 FROM pg_database WHERE datname='messenger_test'" | findstr "1" >nul
if errorlevel 1 docker compose exec -T dev_db createdb -U messenger messenger_test || goto :fail

echo [3/3] Running tests...
cd backend
if not exist node_modules call npm install || goto :fail
call npm test || goto :fail

echo All tests passed.
exit /b 0

:fail
echo Failed at the step shown above.
exit /b 1