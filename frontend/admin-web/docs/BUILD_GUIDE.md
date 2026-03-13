# Validation & Build Guide

이 문서는 프로젝트의 코드 품질을 유지하고 안전하게 도커 이미지를 빌드하기 위한 가이드를 제공합니다.

## 개요
새로 추가된 스크립트들은 **TypeScript 타입 체크**를 먼저 수행하고, 오류가 없을 경우에만 **도커 빌드**를 진행하도록 설계되었습니다. 이를 통해 타입 에러가 포함된 망가진 이미지가 생성되는 것을 방지합니다.

---

## 1. 사용 방법

### 환경 A: Git Bash 또는 Linux/macOS
프로젝트 루트 폴더에서 다음 스크립트를 실행합니다.
```bash
./validate-build.sh
```

### 환경 B: Windows CMD 또는 PowerShell
프로젝트 루트 폴더에서 다음 스크립트를 실행합니다.
```cmd
validate-build.bat
```

### 환경 C: npm 스크립트 직접 실행
`frontend/admin-web` 폴더 내부에서 실행할 수도 있습니다.
*   **타입 체크만 수행**: `npm run type-check`
*   **타입 체크 후 로컬 빌드**: `npm run build:validate`

---

## 2. 동작 프로세스

1.  **Type Checking (`tsc --noEmit`)**:
    *   프로젝트 전체 소스 코드를 스캔하여 TypeScript 문법 및 타입 일치 여부를 검사합니다.
    *   React 19 및 Next.js 16의 엄격한 타입 규칙을 준수해야 통과합니다.
2.  **Docker Building**:
    *   타입 체크가 성공하면 `docker build` 명령어가 실행됩니다.
    *   `admin-web`이라는 이름으로 이미지가 생성됩니다.

---

## 3. 트러블슈팅

### "Cannot find namespace 'JSX'" 에러 발생 시
*   React 19에서는 전역 `JSX` 네임스페이스 대신 `React.ReactNode` 사용이 권장됩니다.
*   컴포넌트 반환 타입을 `JSX.Element` 대신 `React.ReactNode` 또는 `Promise<React.ReactNode>`(서버 컴포넌트)로 수정하세요.

### "npm error enoent" (Dockerfile 빌드 시)
*   빌드 컨텍스트 문제일 확률이 높습니다. 반드시 프로젝트 루트에서 가이드된 명령어를 사용하거나 스크립트를 이용해 주세요.

### "ports are not available" (실행 시)
*   로컬에서 `npm run dev` 등으로 3000번 포트를 이미 사용 중인 경우 발생합니다.
*   기존 프로세스를 종료하거나, `docker run -p 3033:3000 admin-web` 처럼 다른 포트로 매핑하여 실행하세요.
