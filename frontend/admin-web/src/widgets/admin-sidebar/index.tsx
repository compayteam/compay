import React from 'react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { verifyJwt } from '@/shared/lib/jwt';
import redis from '@/shared/lib/redis';
import { SidebarClient } from './ui/SidebarClient';

/**
 * 어드민 사이드바 위젯 (Server Component Wrapper)
 * 인증 데이터를 조회하여 Client Component로 전달합니다.
 */
export const AdminSidebar = async (): Promise<React.ReactNode> => {
  let name = '관리자님';
  let email = 'admin@admin.com';

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('refresh_token')?.value;
    
    if (token) {
      const payload = await verifyJwt(token).catch(() => null);
      if (payload && payload.jti) {
        // Redis에서 세션 정보 조회
        const sessionStr = await redis.get(`rt_session:${payload.jti}`);
        if (sessionStr) {
          const sessionData = JSON.parse(sessionStr);
          name = sessionData.name || name;
          email = sessionData.email || email;
        }
      }
    }
  } catch (error) {
    console.error('[AdminSidebar] Auth fetch error:', error);
    // Redis 에러 등으로 정보를 가져오지 못할 경우 로그인 페이지로 이동
    redirect('/login');
  }

  return <SidebarClient initialName={name} initialEmail={email} />;
};
