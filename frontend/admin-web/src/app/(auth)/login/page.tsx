"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";

/**
 * 에러 메시지 매핑
 */
const ERROR_MESSAGES: Record<string, string> = {
  unauthorized: "등록되지 않은 관리자입니다. 시스템 관리자에게 문의하세요.",
  no_code: "인가 코드를 받지 못했습니다. 다시 시도해주세요.",
  token_exchange_failed: "인증 서버와의 통신에 실패했습니다.",
  userinfo_failed: "사용자 정보를 가져오지 못했습니다.",
  server_error: "서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
};

/**
 * SSAFY SSO 로그인 URL 생성
 */
const getSsafyLoginUrl = (): string => {
  const params = new URLSearchParams({
    client_id: process.env.NEXT_PUBLIC_SSAFY_CLIENT_ID || "",
    redirect_uri: process.env.NEXT_PUBLIC_SSAFY_REDIRECT_URI || "",
    response_type: "code",
  });
  return `https://project.ssafy.com/oauth/sso-check?${params.toString()}`;
};

/**
 * 로그인 폼 컴포넌트
 */
function LoginForm() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error");

  return (
    <div className="min-h-screen relative flex items-center justify-center bg-white font-sans overflow-hidden">
      {/* 배경 요소: 너무 비어보이지 않게 은은한 그라데이션과 패턴 추가 */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] bg-size-[32px_32px] mask-[radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20"></div>
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-point blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center px-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* 중앙 로고 */}
        <div className="p-6">
          <Image
            src="/logo/nameLogo.svg"
            alt="ComPay Logo"
            width={320}
            height={60}
            priority
            className="object-contain"
          />
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="w-full mb-8 p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-[13px] font-medium flex items-center gap-2 shadow-sm animate-in zoom-in-95 duration-300">
            <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            {ERROR_MESSAGES[error] || "알 수 없는 오류가 발생했습니다."}
          </div>
        )}

        {/* 로그인 버튼 영역 */}
        <div className="w-full flex justify-center">
          <a
            href={getSsafyLoginUrl()}
            className="group flex items-center justify-center gap-4 w-full max-w-[280px] py-3.5 px-6 rounded-2xl bg-gray-50/80 hover:bg-gray-100 text-gray-600 font-bold text-[14px] transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <div className="w-6 h-6 flex items-center justify-center overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-300">
              <Image
                src="/logo/ssafyLogo.svg"
                alt="SSAFY Logo"
                width={20}
                height={20}
                className="object-contain"
              />
            </div>
            SSAFY
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * 로그인 페이지
 */
export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="flex flex-col items-center gap-4">
            <div className="w-8 h-8 border-[3px] border-gray-100 border-t-primary rounded-full animate-spin"></div>
            <div className="text-[14px] font-bold text-gray-300 tracking-widest uppercase animate-pulse">
              ComPay
            </div>
          </div>
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}
