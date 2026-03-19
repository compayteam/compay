'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/shared/ui/input/input';

/**
 * 사원 목록 검색 및 필터링 컴포넌트
 * 프리미엄 디자인과 통합 검색 기능을 제공합니다.
 */
export const MemberFilters = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 내부 상태 관리 (URL 파라미터 기반 초기화)
  const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
  const [departmentId, setDepartmentId] = useState(searchParams.get('departmentId') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');
  const [position, setPosition] = useState(searchParams.get('position') || '');
  const [sort, setSort] = useState(searchParams.get('sort') || 'created_at,desc');

  /**
   * 검색 버튼 클릭 시 URL 파라미터 업데이트 및 이동
   */
  const handleSearch = () => {
    const params = new URLSearchParams(searchParams.toString());

    // 필터 값 설정 (값이 없으면 제거)
    if (keyword) params.set('keyword', keyword); else params.delete('keyword');
    if (departmentId) params.set('departmentId', departmentId); else params.delete('departmentId');
    if (status) params.set('status', status); else params.delete('status');
    if (position) params.set('position', position); else params.delete('position');
    if (sort) params.set('sort', sort); else params.delete('sort');

    // 검색 시 항상 첫 페이지로 이동
    params.set('page', '0');

    router.push(`/members?${params.toString()}`, { scroll: false });
  };

  /**
   * 모든 필터 초기화
   */
  const handleReset = () => {
    setKeyword('');
    setDepartmentId('');
    setStatus('');
    setPosition('');
    setSort('created_at,desc');
    router.push('/members', { scroll: false });
  };

  /**
   * 엔터키 입력 시 검색 실행
   */
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="bg-white/80 backdrop-blur-md p-8 rounded-4xl border border-white/20 shadow-2xl mb-10 relative overflow-hidden group">
      {/* 장식용 배경 요소 */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-blue-500/5 rounded-full blur-3xl group-hover:bg-blue-500/10 transition-colors duration-700"></div>
      
      <div className="flex items-center justify-between mb-8">
        <div>
          <h3 className="text-xl font-black text-gray-900 flex items-center gap-2">
            <span className="text-blue-600">🔍</span> 스마트 검색 & 필터
          </h3>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-0.5">Advanced Member Discovery & Analysis</p>
        </div>
        <button 
          onClick={handleReset}
          className="text-xs font-black text-gray-400 hover:text-red-500 transition-colors uppercase tracking-wider flex items-center gap-1.5"
        >
          <span className="text-sm">🔄</span> Reset Filters
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* 통합 검색 */}
        <div className="space-y-2.5">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">통합 검색 (이름, ID, 이메일)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300">@</span>
              <Input
                  placeholder="검색어를 입력하세요..."
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="pl-10 rounded-2xl border-gray-100 bg-gray-50/30 focus:bg-white focus:border-blue-500 focus:ring-blue-500/10 transition-all font-bold text-gray-700 h-12"
              />
            </div>
        </div>

        {/* 선택 필터 그리드 */}
        <div className="grid grid-cols-2 gap-4 col-span-1 lg:col-span-2">
            <div className="space-y-2.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">부서 번호</label>
              <Input
                placeholder="Dept ID"
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
                onKeyDown={handleKeyDown}
                className="rounded-2xl border-gray-100 bg-gray-50/30 focus:bg-white focus:border-blue-500 focus:ring-blue-500/10 transition-all font-bold text-gray-700 h-12"
              />
            </div>
            <div className="space-y-2.5">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">직책 필터</label>
              <Input
                placeholder="예: 대리, 과장"
                value={position}
                onChange={(e) => setPosition(e.target.value)}
                onKeyDown={handleKeyDown}
                className="rounded-2xl border-gray-100 bg-gray-50/30 focus:bg-white focus:border-blue-500 focus:ring-blue-500/10 transition-all font-bold text-gray-700 h-12"
              />
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
        <div className="space-y-2.5">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">사원 상태</label>
          <div className="flex gap-2">
            {['', 'ACTIVE', 'INACTIVE'].map((s) => (
              <button
                key={s}
                onClick={() => setStatus(s)}
                className={`flex-1 h-12 rounded-2xl text-xs font-black border transition-all ${
                  status === s 
                    ? 'bg-gray-900 border-gray-900 text-white shadow-lg shadow-gray-200 scale-[1.02]' 
                    : 'bg-white border-gray-100 text-gray-400 hover:border-blue-200 hover:text-blue-500'
                }`}
              >
                {s === '' ? '전체' : s === 'ACTIVE' ? '수신 중 (ACTIVE)' : '제한됨 (INACTIVE)'}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">데이터 정렬</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="flex h-12 w-full rounded-2xl border border-gray-100 bg-gray-50/30 px-5 text-sm font-black text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all cursor-pointer appearance-none hover:bg-white"
          >
            <option value="created_at,desc">최신순 (이름 1 ➔ 10 보장)</option>
            <option value="created_at,asc">과거순 (1 ➔ 10)</option>
            <option value="name,asc">이름 오름차순 (A-Z)</option>
            <option value="name,desc">이름 내림차순 (Z-A)</option>
            <option value="position,asc">직책순</option>
          </select>
        </div>
      </div>

      <div className="mt-10 flex justify-end items-center gap-6">
        <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest hidden sm:block">
          Powered by Compay Admin Engine v2.0
        </p>
        <button
          onClick={handleSearch}
          className="group relative px-12 py-4 bg-blue-600 text-white rounded-3xl font-black text-sm tracking-widest hover:bg-blue-700 transition-all duration-300 shadow-2xl shadow-blue-200 hover:shadow-blue-300 active:scale-95 overflow-hidden"
        >
          <div className="absolute inset-0 bg-linear-to-r from-blue-400/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          <span className="relative flex items-center gap-3">
            RUN SEARCH QUERY
            <span className="text-xl group-hover:translate-x-1 transition-transform">➡️</span>
          </span>
        </button>
      </div>
    </div>
  );
};
