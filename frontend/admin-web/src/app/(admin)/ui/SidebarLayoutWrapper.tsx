'use client';

import React from 'react';
import { useSidebarStore } from '@/shared/store/use-sidebar-store';

interface SidebarLayoutWrapperProps {
  sidebar: React.ReactNode;
  header: React.ReactNode;
  children: React.ReactNode;
}

/**
 * 사이드바 확장 상태에 따른 레이아웃 조절 클라이언트 컴포넌트
 */
export const SidebarLayoutWrapper = ({
  sidebar,
  header,
  children,
}: SidebarLayoutWrapperProps) => {
  const { isExpanded, toggleSidebar } = useSidebarStore();

  return (
    <div className="min-h-screen bg-gray-50/30 flex relative">
      {/* 모바일 배경 오버레이 */}
      {isExpanded && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* 사이드바 (서버 컴포넌트로 전달받음) */}
      {sidebar}

      {/* 메인 콘텐츠 영역 (사이드바 너비에 따라 여백 조절) */}
      <main
        className={`flex-1 flex flex-col transition-all duration-300 min-w-0 ${
          isExpanded ? 'ml-0 md:ml-64' : 'ml-0 md:ml-20'
        }`}
      >
        {/* 헤더 (서버 컴포넌트로 전달받음) */}
        {header}

        {/* 페이지 콘텐츠 */}
        <div className="p-4 sm:p-6 md:p-8 overflow-x-hidden w-full">{children}</div>
      </main>
    </div>
  );
};
