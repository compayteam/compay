import React from 'react';

/**
 * 어드민 헤더 위젯
 * @returns {JSX.Element} 어드민 헤더
 */
export const AdminHeader = (): React.ReactNode => {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
      <h2 className="text-xl font-bold text-gray-900">Dashboard</h2>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 bg-gray-50/50 px-3 py-1.5 rounded-lg border border-gray-100">
          <span className="text-sm text-gray-500">2026-03-12</span>
          <span className="text-gray-300">|</span>
          <span className="text-sm font-medium text-gray-700">17:15</span>
        </div>
        <button className="w-10 h-10 bg-gray-50 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
          🔔
        </button>
      </div>
    </header>
  );
};
