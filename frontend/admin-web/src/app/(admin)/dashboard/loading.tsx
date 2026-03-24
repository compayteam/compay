import React from 'react';

/**
 * 대시보드 페이지 로딩 스켈레톤
 * @returns {JSX.Element} 대시보드 로딩 표시 UI
 */
export default function DashboardLoading(): React.ReactNode {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-pulse">
      <div className="w-20 h-20 bg-gray-200 rounded-full mb-4"></div>
      <div className="h-8 bg-gray-200 rounded-md w-32 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded-md w-64"></div>
    </div>
  );
}
