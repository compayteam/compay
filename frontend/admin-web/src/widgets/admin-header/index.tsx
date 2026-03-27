"use client"; // 최상단에 추가 (클라이언트 컴포넌트로 선언)

import React, { useState, useEffect } from 'react';
import { useSidebarStore } from '@/shared/store/use-sidebar-store';

export const AdminHeader = (): React.ReactNode => {
  const { toggleSidebar } = useSidebarStore();
  const [mounted, setMounted] = useState(false);
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setMounted(true);
    setTime(new Date()); // 초기 시간 설정

    // 1분(60초)마다 현재 시간 갱신
    const timer = setInterval(() => {
      setTime(new Date());
    }, 60000);

    return () => clearInterval(timer); // 클린업 함수
  }, []);

  // 날짜 포맷 (예: "2026-03-27")
  const formattedDate = time
    ? `${time.getFullYear()}-${String(time.getMonth() + 1).padStart(2, '0')}-${String(time.getDate()).padStart(2, '0')}`
    : "----V--"; // 로딩 중 표시할 모양

  // 시간 포맷 (예: "17:15")
  const formattedTime = time
    ? `${String(time.getHours()).padStart(2, '0')}:${String(time.getMinutes()).padStart(2, '0')}`
    : "--:--";

  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          aria-label="메뉴 열기"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <h2 className="text-lg md:text-xl font-bold text-gray-900">대시보드</h2>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-50/50 px-2 md:px-3 py-1.5 rounded-lg border border-gray-100 text-xs md:text-sm">
          <span className="text-gray-500 hidden sm:inline-block">
            {mounted ? formattedDate : ''}
          </span>
          <span className="text-gray-300 hidden sm:inline-block">|</span>
          <span className="font-medium text-gray-700 w-9 text-center">
            {mounted ? formattedTime : ''}
          </span>
        </div>

        {/* <button className="w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
          🔔
        </button> */}
      </div>
    </header>
  );
};
