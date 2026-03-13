import React from 'react';

/**
 * 대시보드 페이지 (플레이스홀더)
 * 사용자의 요청에 따라 현재는 빈 페이지로 유지합니다.
 * @returns {JSX.Element} 대시보드 플레이스홀더 뷰
 */
export default function DashboardPage(): React.ReactNode {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-4xl mb-4 grayscale">
        📊
      </div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
      <p className="text-gray-500">대시보드 기능은 준비 중입니다. 결제 내역 메뉴를 이용해 주세요.</p>
    </div>
  );
}
