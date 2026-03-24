'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/shared/ui/input/input';
import { getReceiptStatusLabel, ReceiptStatus } from '../model/types';

/**
 * 영수증 증빙 내역 조회를 위한 필터 컴포넌트.
 * URL searchParams를 기반으로 필터 상태를 관리하고, 조회 시 URL을 업데이트합니다.
 */
export const ReceiptFilters = (): React.ReactNode => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL 파라미터로부터 초기 상태 설정
  const [fromDate, setFromDate] = useState<string>(searchParams.get('from') ?? '');
  const [toDate, setToDate] = useState<string>(searchParams.get('to') ?? '');
  const [employeeId, setEmployeeId] = useState<string>(searchParams.get('employeeId') ?? '');
  const [status, setStatus] = useState<string>(searchParams.get('status') ?? '');

  /** 조회 버튼 클릭 시 URL 파라미터 업데이트 */
  const handleSearch = (): void => {
    const params = new URLSearchParams(searchParams.toString());

    // 값이 있으면 설정, 없으면 파라미터 제거
    if (fromDate) params.set('from', fromDate); else params.delete('from');
    if (toDate) params.set('to', toDate); else params.delete('to');
    if (employeeId) params.set('employeeId', employeeId); else params.delete('employeeId');
    if (status) params.set('status', status); else params.delete('status');

    // 필터 변경 시 페이지는 0으로 리셋
    params.set('page', '0');

    router.push(`/receipts?${params.toString()}`, { scroll: false });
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
            영수증 상태
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ReceiptStatus | '')}
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
          >
            <option value="">전체 상태</option>
            <option value="PENDING">{getReceiptStatusLabel('PENDING')}</option>
            <option value="SUCCESS">{getReceiptStatusLabel('SUCCESS')}</option>
            <option value="FAILED">{getReceiptStatusLabel('FAILED')}</option>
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
