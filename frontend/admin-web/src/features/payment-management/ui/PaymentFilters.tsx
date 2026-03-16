
/**
 * 이 지시어가 없으면 Next.js는 기본적으로 모든 컴포넌트를 서버 컴포넌트(Server Component)로 처리하려고 시도
 * 서버 컴포넌트는 서버에서만 실행되므로 위와 같은 브라우저 전용 기능(Hooks, Event Listeners)을 사용할 수 없음
 * 따라서 인터랙티브한 UI 요소(버튼 클릭, 입력 폼 등)가 포함된 컴포넌트 상단에는 반드시 이 선언이 들어가야 함
 */
'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/shared/ui/input/input';

interface PaymentFiltersProps {
  onFilterChange: (filters: any) => void;
}

/**
 * 결제 내역 조회를 위한 필터 컴포넌트
 * @returns {JSX.Element} 필터 UI
 */
export const PaymentFilters = (): React.ReactNode => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 내부 상태 관리
  const [fromDate, setFromDate] = useState(searchParams.get('from') || '');
  const [toDate, setToDate] = useState(searchParams.get('to') || '');
  const [employeeId, setEmployeeId] = useState(searchParams.get('employeeId') || '');
  const [status, setStatus] = useState(searchParams.get('status') || '');

  const handleSearch = () => {
    const params = new URLSearchParams(searchParams.toString());

    // 필터 값 설정 (값이 없으면 제거)
    if (fromDate) params.set('from', fromDate); else params.delete('from');
    if (toDate) params.set('to', toDate); else params.delete('to');
    if (employeeId) params.set('employeeId', employeeId); else params.delete('employeeId');
    if (status) params.set('status', status); else params.delete('status');

    // 필터 변경 시 페이지는 0으로 리셋
    params.set('page', '0');

    router.push(`/payments?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">조회 필터</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <Input
            label="시작일"
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div>
          <Input
            label="종료일"
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
        <div>
          <Input
            label="사원 ID"
            type="text"
            placeholder="사원 번호 입력"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">
            결제 상태
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
          >
            <option value="">전체 상태</option>
            <option value="APPROVED">승인완료</option>
            <option value="PENDING">대기중</option>
            <option value="REJECTED">반려</option>
            <option value="CANCELLED">취소</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <button
          onClick={handleSearch}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-100"
        >
          조회하기
        </button>
      </div>
    </div>
  );
};
