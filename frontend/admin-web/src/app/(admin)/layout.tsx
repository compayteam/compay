import React from 'react';
import { AdminSidebar } from '@/widgets/admin-sidebar';
import { AdminHeader } from '@/widgets/admin-header';
import { AuthInitializer } from '@/shared/ui/auth-initializer';

/**
 * 어드민 공통 레이아웃
 * @param { { children: React.ReactNode } } props - 하위 컴포넌트
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthInitializer>
      <div className="min-h-screen bg-gray-50/30 flex">
        {/* 사이드바 */}
        <AdminSidebar />
        
        {/* 메인 콘텐츠 영역 */}
        <main className="flex-1 ml-64 flex flex-col">
          {/* 헤더 */}
          <AdminHeader />
          
          {/* 페이지 콘텐츠 */}
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </AuthInitializer>
  );
}
