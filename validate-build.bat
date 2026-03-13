@echo off
setlocal
set RED=[31m
set GREEN=[32m
set BLUE=[34m
set NC=[0m

echo [1/2] 타입 체크 진행 중...
cd frontend\admin-web
call npm run type-check

if %errorlevel% neq 0 (
    echo [31m타입 체크 실패. 코드를 확인해 주세요.[0m
    exit /b %errorlevel%
)

echo [32m타입 체크 성공![0m
echo [34m[2/2] 도커 빌드 진행 중...[0m
cd ..\..
docker build -t admin-web ./frontend/admin-web

if %errorlevel% neq 0 (
    echo [31m도커 빌드 실패[0m
    exit /b %errorlevel%
)

echo [32m도커 빌드 완료![0m
endlocal
