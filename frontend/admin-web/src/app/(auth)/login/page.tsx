'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

/**
 * 에러 메시지 매핑
 */
const ERROR_MESSAGES: Record<string, string> = {
  unauthorized: '등록되지 않은 관리자입니다. 시스템 관리자에게 문의하세요.',
  no_code: '인가 코드를 받지 못했습니다. 다시 시도해주세요.',
  token_exchange_failed: '인증 서버와의 통신에 실패했습니다.',
  userinfo_failed: '사용자 정보를 가져오지 못했습니다.',
  server_error: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.',
};

/**
 * SSAFY SSO 로그인 URL 생성
 */
const getSsafyLoginUrl = (): string => {
  const params = new URLSearchParams({
    client_id: process.env.NEXT_PUBLIC_SSAFY_CLIENT_ID || '',
    redirect_uri: process.env.NEXT_PUBLIC_SSAFY_REDIRECT_URI || '',
    response_type: 'code',
  });
  return `https://project.ssafy.com/oauth/sso-check?${params.toString()}`;
};

/**
 * 로그인 폼 (useSearchParams 사용)
 */
function LoginForm() {
  const searchParams = useSearchParams();
  const error = searchParams.get('error');

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md px-8">
        {/* 로고 및 타이틀 */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-linear-to-br from-blue-500 to-indigo-600 mb-6 shadow-lg shadow-blue-500/25">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">관리자 로그인</h1>
          <p className="text-slate-400 text-sm">SSAFY 계정으로 로그인하세요</p>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
            {ERROR_MESSAGES[error] || '알 수 없는 오류가 발생했습니다.'}
          </div>
        )}

        {/* SSO 로그인 버튼 */}
        <a
          href={getSsafyLoginUrl()}
          className="group flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-base transition-all duration-200 shadow-lg shadow-blue-600/25 hover:shadow-blue-500/40 hover:-translate-y-0.5"
        >
          <svg className="w-5 h-5 transition-transform group-hover:scale-110" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
          </svg>
          SSAFY 계정으로 로그인
        </a>

        {/* 안내 텍스트 */}
        <p className="mt-8 text-center text-xs text-slate-500">
          사전에 등록된 관리자 계정만 로그인이 가능합니다
        </p>
      </div>
    </div>
  );
}

/**
 * 로그인 페이지
 */
export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-slate-400">로딩 중...</div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
