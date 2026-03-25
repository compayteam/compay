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
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">사원 검색 필터</h3>
        <button 
          onClick={handleReset}
          className="text-sm font-medium text-gray-400 hover:text-red-500 transition-colors flex items-center gap-1.5"
        >
          필터 초기화
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* 통합 검색 */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700 block">통합 검색</label>
          <Input
            placeholder="이름, ID, 이메일"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            onKeyDown={handleKeyDown}
            className="rounded-lg h-10 border-gray-200 text-sm"
          />
        </div>

        {/* 부서 번호 */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700 block">부서 번호</label>
          <Input
            placeholder="부서 번호"
            value={departmentId}
            onChange={(e) => setDepartmentId(e.target.value)}
            onKeyDown={handleKeyDown}
            className="rounded-lg h-10 border-gray-200 text-sm"
          />
        </div>

        {/* 직책 필터 */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700 block">직책</label>
          <Input
            placeholder="대리, 과장 등"
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            onKeyDown={handleKeyDown}
            className="rounded-lg h-10 border-gray-200 text-sm"
          />
        </div>

        {/* 데이터 정렬 */}
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-700 block">정렬 기준</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/10 transition-all cursor-pointer"
          >
            <option value="created_at,desc">최신순</option>
            <option value="created_at,asc">과거순</option>
            <option value="name,asc">이름 (가-하)</option>
            <option value="name,desc">이름 (하-가)</option>
            <option value="position,asc">직책순</option>
          </select>
        </div>

        {/* 사원 상태 */}
        <div className="space-y-1.5 lg:col-span-2">
          <label className="text-sm font-medium text-gray-700 block">사원 상태</label>
          <div className="flex gap-2">
            {[
              { label: '전체', value: '' },
              { label: '활성', value: 'ACTIVE' },
              { label: '비활성', value: 'INACTIVE' },
            ].map((s) => (
              <button
                key={s.value}
                onClick={() => setStatus(s.value)}
                className={`flex-1 h-10 rounded-lg text-sm font-medium border transition-all ${
                  status === s.value 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                    : 'bg-white border-gray-200 text-gray-600 hover:border-blue-500 hover:text-blue-600'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleSearch}
          className="px-8 py-2.5 bg-blue-600 text-white rounded-lg font-semibold text-sm hover:bg-blue-700 transition-all shadow-sm shadow-blue-100 active:scale-95"
        >
          검색 실행
        </button>
      </div>
    </div>
  );
};
