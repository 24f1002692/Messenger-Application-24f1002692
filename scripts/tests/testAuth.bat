@echo off
REM Usage:  scripts\tests\testAuth.bat -> tests http://localhost:3000
REM         scripts\tests\testAuth.bat https://xxx.onrender.com -> tests a deployed server
setlocal
cd /d "%~dp0..\.."

set BASE=%~1
if "%BASE%"=="" set BASE=http://localhost:3000
if not exist cookies mkdir cookies
set JAR=cookies\messenger_cookies.txt
set JSON=-H "Content-Type: application/json"
if exist "%JAR%" del "%JAR%"

REM local only: remove the test user left by a previous run, so this script can be re-run
if "%BASE%"=="http://localhost:3000" docker exec messenger-dev-db psql -U messenger -d messenger -c "DELETE FROM users WHERE username IN ('curltest','curltest2','curlother')" >nul 2>&1

echo ===== GOOD CASES =====
echo.
echo [1] signup (expect 201)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signup" %JSON% -d "{\"username\":\"curltest\",\"email\":\"curltest@example.com\",\"phone\":\"9876501111\",\"password\":\"secret123\"}"
echo.
echo [2] signin with email, saves the cookie (expect 200)
curl -s -w " -> HTTP %%{http_code}\n" -c "%JAR%" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"curltest@example.com\",\"password\":\"secret123\"}"
echo.
echo [3] me, sending the cookie (expect 200)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" "%BASE%/api/auth/me"
echo.
echo [4] signin with phone (expect 200)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"9876501111\",\"password\":\"secret123\"}"
echo.
echo [5] signout (expect 200)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -c "%JAR%" -X POST "%BASE%/api/auth/signout"
echo.
echo ===== BAD CASES =====
echo.
echo [6] me after signout (expect 401)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" "%BASE%/api/auth/me"
echo.
echo [7] signup with a taken username (expect 409)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signup" %JSON% -d "{\"username\":\"curltest\",\"email\":\"other@example.com\",\"phone\":\"9876502222\",\"password\":\"secret123\"}"
echo.
echo [8] signup with bad input (expect 400, field errors)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signup" %JSON% -d "{\"username\":\"ab\",\"email\":\"bad\",\"phone\":\"123\",\"password\":\"short\"}"
echo.
echo [9] signup with an extra field (expect 400)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signup" %JSON% -d "{\"username\":\"zed\",\"email\":\"z@example.com\",\"phone\":\"9876503333\",\"password\":\"secret123\",\"isAdmin\":true}"
echo.
echo [10] signin with a wrong password (expect 401)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"curltest@example.com\",\"password\":\"wrongpass1\"}"
echo.
echo [11] signin with an unknown user (expect 401, same message as [10])
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"nobody@example.com\",\"password\":\"secret123\"}"
echo.
echo [12] signin without a password (expect 400)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"curltest@example.com\"}"
echo.
echo [13] me with no cookie (expect 401)
curl -s -w " -> HTTP %%{http_code}\n" "%BASE%/api/auth/me"
echo.
echo [14] me with a fake cookie (expect 401)
curl -s -w " -> HTTP %%{http_code}\n" -H "Cookie: messenger_access_token=junk" "%BASE%/api/auth/me"
echo.
echo [15] broken JSON (expect 400)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signup" %JSON% -d "{bad"
echo.
echo [16] unknown route (expect 404)
curl -s -w " -> HTTP %%{http_code}\n" "%BASE%/api/auth/nope"
echo.

echo ===== PROFILE AND DELETE ACCOUNT =====
echo.
echo [17] signup a second user, for the "taken username" case (expect 201)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signup" %JSON% -d "{\"username\":\"curlother\",\"email\":\"other2@example.com\",\"phone\":\"9876502222\",\"password\":\"secret123\"}"
echo.
echo [18] signin as curltest (expect 200)
curl -s -w " -> HTTP %%{http_code}\n" -c "%JAR%" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"curltest@example.com\",\"password\":\"secret123\"}"
echo.
echo [19] change username to curltest2 (expect 200, new username in the answer)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X PATCH "%BASE%/api/auth/me" %JSON% -d "{\"username\":\"curltest2\"}"
echo.
echo [20] change username to one that is taken (expect 409)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X PATCH "%BASE%/api/auth/me" %JSON% -d "{\"username\":\"curlother\"}"
echo.
echo [21] change username to an invalid one (expect 400)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X PATCH "%BASE%/api/auth/me" %JSON% -d "{\"username\":\"a!\"}"
echo.
echo [22] try to change the email through the same endpoint (expect 400)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X PATCH "%BASE%/api/auth/me" %JSON% -d "{\"username\":\"fine_name\",\"email\":\"x@y.com\"}"
echo.
echo [23] change username with no cookie (expect 401)
curl -s -w " -> HTTP %%{http_code}\n" -X PATCH "%BASE%/api/auth/me" %JSON% -d "{\"username\":\"fine_name\"}"
echo.
echo [24] delete account with a wrong password (expect 403)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X DELETE "%BASE%/api/auth/me" %JSON% -d "{\"password\":\"wrongpass1\"}"
echo.
echo [25] delete account without a password (expect 400)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X DELETE "%BASE%/api/auth/me" %JSON% -d "{}"
echo.
echo [26] delete account with the right password (expect 200)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X DELETE "%BASE%/api/auth/me" %JSON% -d "{\"password\":\"secret123\"}"
echo.
echo [27] me with the OLD cookie after deletion (expect 401)
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" "%BASE%/api/auth/me"
echo.
echo [28] signin to the deleted account (expect 401)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"curltest@example.com\",\"password\":\"secret123\"}"
echo.
echo [29] cleanup: signin as curlother, then delete it (expect 200, 200)
curl -s -w " -> HTTP %%{http_code}\n" -c "%JAR%" -X POST "%BASE%/api/auth/signin" %JSON% -d "{\"identifier\":\"other2@example.com\",\"password\":\"secret123\"}"
curl -s -w " -> HTTP %%{http_code}\n" -b "%JAR%" -X DELETE "%BASE%/api/auth/me" %JSON% -d "{\"password\":\"secret123\"}"
echo.
echo [30] signin request from an unknown website (expect 403)
curl -s -w " -> HTTP %%{http_code}\n" -X POST "%BASE%/api/auth/signin" %JSON% -H "Origin: https://evil.example" -d "{\"identifier\":\"curltest@example.com\",\"password\":\"secret123\"}"
echo.
echo Done.