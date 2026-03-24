import React from 'react';

/**
 * 영수증 증빙 내역 페이지 로딩 스켈레톤
 */
export default function ReceiptsLoading(): React.ReactNode {
  return (
    <div className="max-w-[1400px] mx-auto relative animate-pulse">
      <div className="mb-8">
        <div className="h-8 bg-gray-200 rounded-md w-48 mb-2"></div>
        <div className="h-5 bg-gray-200 rounded-md w-96"></div>
      </div>

      {/* 필터 섹션 스켈레톤 */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <div className="flex-1 h-12 bg-gray-100 rounded-xl"></div>
          <div className="w-full md:w-32 h-12 bg-gray-200 rounded-xl"></div>
        </div>
      </div>

      {/* 영수증 목록 테이블 스켈레톤 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10 min-h-[500px]">
        {/* 테이블 헤더 */}
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <div className="flex items-center gap-3">
            <div className="h-6 bg-gray-200 rounded-md w-32"></div>
            <div className="h-5 bg-gray-200 rounded-md w-24"></div>
          </div>
          <div className="h-10 bg-gray-200 rounded-md w-32"></div>
        </div>
        
        {/* 테이블 본체 */}
        <div className="w-full">
          <div className="bg-gray-50/80 border-b border-gray-100 h-12"></div>
          {[...Array(10)].map((_, i) => (
            <div key={`row-${i}`} className="border-b border-gray-50 h-16 flex items-center px-6 gap-4">
              <div className="w-24 h-5 bg-gray-100 rounded"></div>
              <div className="flex-1 h-5 bg-gray-100 rounded"></div>
              <div className="w-32 h-5 bg-gray-100 rounded"></div>
              <div className="w-24 h-6 bg-gray-200 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
