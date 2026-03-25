# POS 모바일 테스트 가이드 (Ngrok)

이 문서는 로컬에서 개발 중인 POS 프론트엔드(`pos-web`)를 실제 스마트폰 기기에서 접속하고 테스트하기 위한 가이드입니다.

스마트폰에서 단순히 PC의 `localhost`로 접속할 수 없기 때문에 **Ngrok**을 사용하여 외부 보조 터널을 생성하고, 안전하게 로컬 환경을 모바일에 띄우는 방법을 안내합니다.

---

## 🚀 진행 순서

### 1. 백엔드 서버 실행
POS 서비스는 데이터를 백엔드 API와 통신하여 가져옵니다. 
데이터베이스와 레디스가 띄워져 있는지 확인한 후 백엔드(Spring Boot) 서버를 `8080` 포트로 실행합니다.

### 2. POS 프론트엔드 실행
웹 프론트엔드(Next.js) 서버를 실행합니다.
```bash
cd frontend/pos-web
npm run dev
```
> 서버가 정상적으로 포트 `3000`에서 실행되었는지 확인합니다.

### 3. Ngrok 실행
새 터미널을 열고 포트 3000에 대한 Ngrok 터널을 생성합니다. (Ngrok이 설치되어 있지 않다면 `npx`를 사용하면 편합니다)
```bash
npx ngrok http 3000
```
명령어를 실행하면 터미널 창에 아래와 같은 퍼블릭 URL이 나타납니다.
```text
Forwarding                    https://[랜덤-도메인].ngrok-free.app -> http://localhost:3000
```

### 4. Next.js Host 허용 설정 (필요시)
Next.js 15+ 또는 특정 보안 설정이 된 경우 Ngrok의 임의 도메인 접속을 차단할 수 있습니다.
접속이 거부된다면 `next.config.ts` 내의 `allowedDevOrigins` 배열에 Ngrok 도메인을 추가해주세요.

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "추가할-ngrok-도메인.ngrok-free.app" // 예: 본인의 ngrok 주소
  ],
  // ... 생략
};
```

---

## 📱 모바일에서 접속 & 테스트

1. 스마트폰의 인터넷 브라우저(Safari, Chrome 등)를 엽니다.
2. Ngrok 터미널에 나온 **Forwarding 주소 (https://...) 를 직접 입력**하거나 해당 링크를 PC 카카오톡 등으로 자신에게 보내어 스마트폰에서 누릅니다.
3. PC에서 뜨는 화면과 동일하게 스마트폰 브라우저에 POS 웹 화면이 나타납니다!

---

## 🛠️ 트러블슈팅 (API 연동 문제 해결)

**Q. QR 스캔 후 "Load failed" 또는 "서버 통신 실패" 에러가 나요!**

모바일에 띄워진 웹에서 곧바로 `http://localhost:8080/...` (백엔드 포트)로 API를 쏘면, 폰 입장에서는 폰 자체의 로컬호스트를 뒤지기 때문에 통신에 실패합니다.

이 문제를 해결하기 위해 `pos-web`의 `next.config.ts`에는 **Rewrite(프록시) 설정**이 되어 있습니다.

```typescript
// next.config.ts 예시
async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: "http://localhost:8080/api/:path*", // Next.js가 백엔드로 대신 요청해줌
      },
    ];
}
```

프론트엔드 코드 내부에서는 API를 찌를 때 `http://localhost:8080`을 붙이지 말고 **상대 경로(`fetch("/api/v2/pos/payments/qr")`)** 로 사용하면, Next.js 서버(Ngrok URL 발급 서버)에서 알아서 백엔드로 요청을 중계해줍니다. 

> **참고:** `next.config.ts`가 수정되었다면 반드시 프론트엔드 터미널 창에서 프론트 서버(`npm run dev`)를 껐다가 다시 켜야 Rewrite 설정이 덮어씌워집니다.
