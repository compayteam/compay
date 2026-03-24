import React from 'react';

/**
 * 사원 관리 페이지 로딩 스켈레톤
 * 페이지 이동 시 렌더링 블로킹을 방지하기 위한 Fallback UI입니다.
 */
export default function MembersLoading(): React.ReactNode {
  return (
    <div className="max-w-[1240px] mx-auto pb-20 animate-pulse">
      {/* 타이틀 영역 스켈레톤 */}
      <div className="mb-12">
        <div className="h-10 bg-gray-200 rounded-md w-64 mb-4"></div>
        <div className="h-5 bg-gray-200 rounded-md w-96"></div>
      </div>

      {/* 검색 필터 영역 스켈레톤 */}
      <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 h-12 bg-gray-100 rounded-xl"></div>
          <div className="w-full md:w-48 h-12 bg-gray-100 rounded-xl"></div>
          <div className="w-full md:w-48 h-12 bg-gray-100 rounded-xl"></div>
          <div className="w-full md:w-32 h-12 bg-gray-200 rounded-xl"></div>
        </div>
      </div>

      {/* 요약 카드 대시보드 스켈레톤 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 mt-8">
        {[...Array(4)].map((_, i) => (
          <div key={`summary-${i}`} className="h-28 bg-white border border-gray-100 rounded-2xl p-5 shadow-sm">
            <div className="h-4 bg-gray-100 rounded md:w-1/2 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded md:w-2/3"></div>
          </div>
        ))}
      </div>

      {/* 테이블 영역 스켈레톤 */}
      <div className="bg-white border flex-1 border-gray-100 rounded-2xl shadow-sm overflow-hidden flex flex-col min-h-[500px]">
        {/* 테이블 헤더/액션바 스켈레톤 */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-white">
          <div className="h-5 bg-gray-200 rounded-md w-32"></div>
          <div className="flex gap-2">
            <div className="h-10 w-24 bg-gray-100 rounded-xl"></div>
            <div className="h-10 w-32 bg-gray-200 rounded-xl"></div>
          </div>
        </div>

        {/* 테이블 본체 스켈레톤 */}
        <div className="w-full overflow-x-auto">
          <div className="w-full min-w-[1000px]">
            {/* 테이블 헤더 */}
            <div className="bg-gray-50/80 border-b border-gray-100 h-12"></div>
            {/* 테이블 행 */}
            {[...Array(10)].map((_, i) => (
              <div key={`row-${i}`} className="border-b border-gray-50 h-16 flex items-center px-6 gap-4">
                <div className="h-10 w-10 bg-gray-100 rounded-full shrink-0"></div>
                <div className="flex-1 h-5 bg-gray-100 rounded"></div>
                <div className="flex-1 h-5 bg-gray-100 rounded"></div>
                <div className="flex-1 h-8 bg-gray-100 rounded-full"></div>
                <div className="w-20 h-5 bg-gray-100 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
