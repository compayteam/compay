# 파이썬 3.9 슬림 버전 (머신러닝/데이터 처리 호환성이 보통 제일 좋습니다)
FROM python:3.11.9

# 작업 디렉토리 설정
WORKDIR /app

# 패키지 설치 목록만 먼저 복사 (도커 캐시 활용해서 빌드 속도 올리기 위함)
COPY requirements.txt .

# 패키지 설치
RUN pip install --no-cache-dir -r requirements.txt

# 나머지 파이썬 코드와 모델 파일(.pkl) 전체 복사
COPY . .

# FastAPI 기본 포트 노출
EXPOSE 8000

# 서버 실행
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]