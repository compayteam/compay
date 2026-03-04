# 프론트엔드 (Next.js & React Native) 초기 환경 세팅
---

## 🏗️ 1. 프로젝트 구조 개요
`frontend` 폴더 내부는 어드민 웹과 모바일 앱 두 개의 독립적인 프로젝트로 구성

```text
c:\SSAFY\S14P21B108\frontend\
 ├── admin-web/     # 컴페이 어드민용 웹 서비스 (Next.js)
 └── mobileApp/     # 실무자 결제용 모바일 어플리케이션 (React Native)
```

## 🌐 2. 어드민 웹 (`admin-web`) 세팅 정보
관리자(어드민)가 법인카드 한도를 관리하고 결제 내역을 모니터링하기 위한 대시보드 형태의 파트입니다.
*   **Framework:** Next.js 16 (최신버전, App Router 방식)
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS
*   **Config:** ESLint 기본 내장
*   **실행 방법:**
    1.  VS Code 등의 터미널에서 `frontend/admin-web` 폴더로 이동합니다. (`cd admin-web`)
    2.  `npm run dev` 명령어를 입력합니다.
    3.  웹 브라우저에서 `http://localhost:3000` 접속 확인

## 📱 3. 모바일 앱 (`mobileApp`) 세팅 정보
기업의 일반 임직원이 실제 오프라인/온라인에서 법인카드로 결제할 때 사용하는 모바일 앱 파트입니다.
*   **Framework:** React Native (최신 CLI 기반)
*   **Language:** TypeScript
*   **State Management:** Redux Toolkit & React-Redux
*   **실행 방법 (Android 기준):**
    1.  컴퓨터에 Android Studio와 Android SDK가 설치 및 환경변수(ANDROID_HOME) 세팅이 완료되어 있어야 합니다.
    2.  터미널에서 `frontend/mobileApp` 폴더로 이동합니다. (`cd mobileApp`)
    3.  (선택) 패키지가 없다면 `npm install` 실행
    4.  `npm run android` 명령어로 안드로이드 시뮬레이터를 띄웁니다.

---