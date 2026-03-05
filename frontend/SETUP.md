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

### ⚙️ 필수 실행 환경 및 설치 (Android 기준)

1.  **IDE:** Android Studio 설치
2.  **Java JDK:** JDK 17 설치 및 `JAVA_HOME` 환경변수 설정 (다른 버전 사용 시 Gradle 빌드 에러 발생)
3.  **Android SDK 설정** (SDK Manager 확인 필수):
    *   **SDK Platform:** Android API Level 35 (안정성 확보를 위해 35 권장)
    *   **SDK Tools:** Android SDK Command-line Tools (latest)
4.  **환경 변수 (`ANDROID_HOME`) 설정 완료하기:**
    *   **Windows:** 환경 변수 편집 창에서 `ANDROID_HOME` 변수를 `C:\Users\[본인계정명]\AppData\Local\Android\Sdk` 로 생성하고, `Path`에 `%ANDROID_HOME%\emulator`(avd) 및 `%ANDROID_HOME%\platform-tools`(adb) 추가.
5.  **가상 기기 (AVD):** Pixel 9

### 🚀 실행 방법

1.  터미널에서 프로젝트 폴더로 이동: `cd frontend/mobileApp`
2.  패키지 설치: `npm install`
3.  안드로이드 앱 빌드 및 에뮬레이터 실행: `npm run android`

---