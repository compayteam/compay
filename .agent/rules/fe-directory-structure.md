---
trigger: always_on
---

# 어드민 웹 (Next.js)

이 프로젝트는 [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app)으로 생성된 [Next.js](https://nextjs.org) 프로젝트입니다. 컴페이의 법인카드 한도 관리 및 결제 내역 모니터링을 위한 대시보드로 활용됩니다.


# RULE
- Tablet 사이즈를 위한 반응형 작동해야됨
- 모든 주석은 한글로 작성
- 타입을 auto 같은 거 쓰지 말고 엄격하게 사용할 것
- 이후에 부가기능이 계속 추가될 예정이므로 그럴 때에도 수정이 용이하도록 깔끔한 구조로 작성해야함


## 시작하기

우선, 개발 서버를 실행하세요:

```bash
npm run dev
# 또는
yarn dev
# 또는
pnpm dev
# 또는
bun dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

`app/page.tsx` 파일을 수정하여 페이지 편집을 시작할 수 있습니다. 파일을 편집하고 저장하면 페이지가 자동으로 업데이트됩니다.

이 프로젝트는 새로운 폰트 로드 및 최적화를 위해 [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts)를 사용하여 [Geist](https://vercel.com/font) 폰트를 적용하고 있습니다.

## 폴더 구조

```
src/
├─ app/
│  ├─ api/
│  │  ├─ auth/
│  │  │  └─ refresh/route.ts         # /api/auth/refresh
│  │  ├─ members/
│  │  │  └─ route.ts                 # 필요할 때만 BFF 용도
│  │  ├─ payments/
│  │  │  └─ route.ts
│  │  └─ receipts/
│  │     └─ route.ts
│  │
│  ├─ (auth)/
│  │  ├─ login/
│  │  │  └─ page.tsx                 # /login
│  │  └─ layout.tsx
│  │
│  ├─ (admin)/
│  │  ├─ layout.tsx                  # 사이드바/헤더 포함 어드민 공통 레이아웃
│  │  ├─ dashboard/
│  │  │  └─ page.tsx
│  │  ├─ members/
│  │  │  ├─ page.tsx                 # /members
│  │  │  └─ [memberId]/
│  │  │     └─ page.tsx              # /members/:memberId
│  │  ├─ payments/
│  │  │  ├─ page.tsx                 # /payments
│  │  │  └─ [paymentId]/
│  │  │     └─ page.tsx
│  │  ├─ receipts/
│  │  │  ├─ page.tsx                 # /receipts
│  │  │  └─ [receiptId]/
│  │  │     └─ page.tsx
│  │  ├─ admins/
│  │  │  └─ page.tsx                 # 관리자 계정 관리
│  │  ├─ roles/
│  │  │  └─ page.tsx                 # 권한 관리
│  │  └─ settings/
│  │     └─ page.tsx
│  │
│  ├─ globals.css
│  ├─ layout.tsx
│  └─ page.tsx
│
├─ features/
│  ├─ auth/
│  │  ├─ api/
│  │  ├─ hooks/
│  │  ├─ model/
│  │  └─ ui/
│  │
│  ├─ member-management/
│  │  ├─ api/
│  │  ├─ hooks/
│  │  ├─ model/
│  │  ├─ ui/
│  │  └─ lib/
│  │
│  ├─ payment-management/
│  │  ├─ api/
│  │  ├─ hooks/
│  │  ├─ model/
│  │  ├─ ui/
│  │  └─ lib/
│  │
│  └─ receipt-management/
│     ├─ api/
│     ├─ hooks/
│     ├─ model/
│     ├─ ui/
│     └─ lib/
│
├─ shared/
│  ├─ api/
│  │  ├─ client.ts
│  │  └─ endpoints.ts
│  ├─ ui/
│  │  ├─ button/
│  │  ├─ modal/
│  │  ├─ table/
│  │  ├─ input/
│  │  ├─ badge/
│  │  └─ pagination/
│  ├─ hooks/
│  │  ├─ useDebounce.ts
│  │  ├─ useModal.ts
│  │  └─ usePagination.ts
│  ├─ lib/
│  │  ├─ auth.ts
│  │  ├─ formatDate.ts
│  │  ├─ formatNumber.ts
│  │  └─ downloadFile.ts
│  ├─ constants/
│  └─ types/
│
├─ widgets/
│  ├─ admin-sidebar/
│  ├─ admin-header/
│  ├─ page-header/
│  └─ search-filter-bar/
│
├─ providers/
│  ├─ query-provider.tsx
│  └─ auth-provider.tsx
│
├─ store/
│  └─ ui-store.ts
│
├─ public/
│  ├─ fonts/
│  ├─ images/
│  └─ favicon.ico
│
├─ package.json
├─ tsconfig.json
├─ postcss.config.mjs
└─ .env.local
```

## 주요 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS

## 더 알아보기

Next.js에 대해 더 알아보려면 다음 리소스들을 확인하세요:

- [Next.js 문서 (Documentation)](https://nextjs.org/docs) - Next.js의 기능과 API를 학습할 수 있습니다.
- [Next.js 배우기 (Learn Next.js)](https://nextjs.org/learn) - 인터랙티브 형태의 튜토리얼입니다.

## 배포 (Vercel)

자세한 내용은 [Next.js 배포 문서](https://nextjs.org/docs/app/building-your-application/deploying)를 참고하세요.