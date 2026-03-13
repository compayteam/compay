#!/bin/bash

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}[1/2] 타입 체크 진행 중...${NC}"
cd frontend/admin-web
npm run type-check

if [ $? -eq 0 ]; then
    echo -e "${GREEN}타입 체크 성공!${NC}"
    echo -e "${BLUE}[2/2] 도커 빌드 진행 중...${NC}"
    cd ../..
    docker build -t admin-web ./frontend/admin-web
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}도커 빌드 완료!${NC}"
    else
        echo -e "${RED}도커 빌드 실패${NC}"
        exit 1
    fi
else
    echo -e "${RED}타입 체크 실패. 코드를 확인해 주세요.${NC}"
    exit 1
fi
