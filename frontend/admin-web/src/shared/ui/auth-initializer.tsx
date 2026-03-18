'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/shared/store/auth-store';
import { apiClient } from '@/shared/lib/apiClient';

/**
 * 전역 인증 초기화 컴포넌트
 * - 새로고침 등으로 메모리의 Access Token이 날아갔을 때,
 *   클라이언트 사이드 부팅 시점에 `/api/auth/refresh`를 호출하여
 *   Zustand 스토어를 복구합니다.
 */
export function AuthInitializer({ children }: { children: React.ReactNode }) {
  const { accessToken, setAuth } = useAuthStore();
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const initAuth = async () => {
      // 이미 토큰이 있다면 (CSR 라우팅 등에 의해) 바로 통과
      if (accessToken) {
        if (isMounted) setIsInitializing(false);
        return;
      }

      try {
        // 최초 로드 시 쿠키의 refresh_token을 이용해 AT 발급 시도
        const { data } = await apiClient.post('/api/v1/admin/auth/refresh');
        
        if (isMounted) {
          setAuth({
            accessToken: data.accessToken,
            adminId: data.adminId,
            name: data.name,
            email: data.email,
          });
        }
      } catch (error) {
        // 인증이 안 된 사용자 (로그인 전) -> 미들웨어가 알아서 차단하거나
        // 권한 우회 처리를 맡기므로 여기서는 조용히 넘깁니다 (또는 상황에 맞게 처리)
        console.log('No valid session found during initialization');
      } finally {
        if (isMounted) setIsInitializing(false);
      }
    };

    initAuth();

    return () => {
      isMounted = false;
    };
  }, [accessToken, setAuth]);

  // 로딩 UI를 띄우거나, 상관없이 children을 렌더링할지는 기획에 따라 다름
  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50/30">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}
