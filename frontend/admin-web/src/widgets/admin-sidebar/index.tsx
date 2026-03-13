import React from 'react';
import Link from 'next/link';

/**
 * 어드민 사이드바 위젯
 * @returns {JSX.Element} 어드민 사이드바
 */
export const AdminSidebar = (): React.ReactNode => {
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
        </nav>
      </div>
      <div className="mt-auto p-6 border-t border-gray-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-lg">👤</div>
          <div>
            <p className="text-sm font-semibold text-gray-900">관리자님</p>
            <p className="text-xs text-gray-400 font-medium">Admin Account</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
