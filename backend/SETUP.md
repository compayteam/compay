# 백엔드(Spring Boot) 초기 환경 세팅
---

## 🏗️ 1. 프로젝트 기본 스펙
*   **Framework:** Spring Boot 3.5.11
*   **Language:** Java 17
*   **Build Tool:** Gradle
*   **Package Name:** `com.b108.compay`
*   **핵심 의존성 (`build.gradle`):**
    *   `spring-boot-starter-web` (REST API 구성)
    *   `spring-boot-starter-data-jpa` & `postgresql` (DB 연동)
    *   `spring-boot-starter-security` (보안/인증)
    *   `spring-boot-starter-data-redis` (분산 캐싱/토큰 저장)
    *   `springdoc-openapi-starter-webmvc-ui:2.3.0` (Swagger API 문서화)

## 🐳 2. 인프라 연결 설정 (Docker)
아직 안됨.

## 🔐 3. 보안 및 환경 변수 분리 (`.env`)
깃허브에 DB 비밀번호 등 민감한 정보가 하드코딩 되어 올라가는 것을 방지합니다.
*   **`.env` 생성 필수:** 클론 받은 후 제일 먼저 최상위에 `.env` 파일을 만들고 아래 변수들을 채워야 합니다. (`.gitignore`에 의해 이 파일은 깃에 안 올라갑니다.)
    ```env
    # .env 예시
    DB_HOST=localhost
    DB_PORT=5432
    DB_NAME=compay
    DB_USERNAME=myuser
    DB_PASSWORD=mypassword
    REDIS_HOST=localhost
    REDIS_PORT=6379
    ```
*   **`application.yml` 연동 완료:** 위 `.env`의 값을 `${DB_NAME:compay}` 형태로 동적으로 읽어옵니다.

## 🚧 4. 초기 개발 편의성 세팅
*   **Spring Security 임시 접근 허용:** `SecurityConfig.java`를 통해 당분간 모든 경로를 `permitAll()` 처리해두었습니다. (API 테스트 단계에서 401/403 에러로 막히는 것 방지)
*   **Swagger-UI (API 명세서):** `SwaggerConfig.java`를 세팅했습니다. 서버 구동 후 아래 주소로 접속하면 API 테스트 문서를 볼 수 있으며, JWT 입력란도 뚫려 있습니다.
    *   `http://localhost:8080/swagger-ui/index.html`

---