import React from 'react';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { verifyJwt } from '@/shared/lib/jwt';
import redis from '@/shared/lib/redis';
import { ProfileDropdown } from './ui/ProfileDropdown';

/**
 * 어드민 사이드바 위젯
 * @returns {JSX.Element} 어드민 사이드바
 */
export const AdminSidebar = async (): Promise<React.ReactNode> => {
  let name = '관리자님';
  let email = 'Admin Account';

  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('refresh_token')?.value;
    
    if (token) {
      const payload = await verifyJwt(token).catch(() => null);
      if (payload && payload.jti) {
        const sessionStr = await redis.get(`rt_session:${payload.jti}`);
        if (sessionStr) {
          const sessionData = JSON.parse(sessionStr);
          name = sessionData.name || name;
          email = sessionData.email || email;
        }
      }
    }
  } catch (error) {
    console.error('Sidebar auth fetch error:', error);
  }

  return (
    <aside className="w-64 bg-white border-r border-gray-100 flex flex-col h-screen fixed left-0 top-0">
      <div className="p-6">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-100 mb-8">
          C
        </div>
        <nav className="flex flex-col gap-2">
          <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-blue-600 bg-blue-50 font-medium transition-all group">
            <span className="w-5 h-5 bg-blue-600/10 rounded flex items-center justify-center">📊</span>
            대시보드
          </Link>
          <Link href="/payments" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 font-medium transition-all group">
            <span className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center transition-colors group-hover:bg-blue-100">💳</span>
            결제 내역
          </Link>
          <Link href="/members" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 font-medium transition-all group">
            <span className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center transition-colors group-hover:bg-blue-100">👥</span>
            사원 관리
          </Link>
          <Link href="/receipts" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 font-medium transition-all group">
            <span className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center transition-colors group-hover:bg-blue-100">📄</span>
            영수증 관리
          </Link>
          <Link href="/fds-logs" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-500 hover:bg-gray-50 font-medium transition-all group">
            <span className="w-5 h-5 bg-gray-100 rounded flex items-center justify-center transition-colors group-hover:bg-blue-100">🚨</span>
            이상 결제 로그
          </Link>
        </nav>
      </div>
      
      <ProfileDropdown name={name} email={email} />
    </aside>
  );
};
