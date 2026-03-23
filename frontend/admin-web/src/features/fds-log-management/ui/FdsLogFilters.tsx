'use client';

import React, { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/shared/ui/input/input';
import { FdsSeverity, FdsDetectionType, FdsReviewStatus } from '../model/types';

/**
 * 이상 결제 로그 조회를 위한 필터 컴포넌트.
 * URL searchParams를 기반으로 필터 상태를 관리하고, 조회 시 URL을 업데이트합니다.
 */
export const FdsLogFilters = (): React.ReactNode => {
  const router = useRouter();
  const searchParams = useSearchParams();

  // URL 파라미터로부터 초기 상태 설정
  const [fromDate, setFromDate] = useState<string>(searchParams.get('from') ?? '');
  const [toDate, setToDate] = useState<string>(searchParams.get('to') ?? '');
  const [employeeId, setEmployeeId] = useState<string>(searchParams.get('employeeId') ?? '');
  const [severity, setSeverity] = useState<string>(searchParams.get('severity') ?? '');
  const [detectionType, setDetectionType] = useState<string>(
    searchParams.get('detectionType') ?? ''
  );
  const [reviewStatus, setReviewStatus] = useState<string>(
    searchParams.get('reviewStatus') ?? ''
  );

  /** 조회 버튼 클릭 시 URL 파라미터 업데이트 */
  const handleSearch = (): void => {
    const params = new URLSearchParams(searchParams.toString());

    // 값이 있으면 설정, 없으면 파라미터 제거
    if (fromDate) params.set('from', fromDate); else params.delete('from');
    if (toDate) params.set('to', toDate); else params.delete('to');
    if (employeeId) params.set('employeeId', employeeId); else params.delete('employeeId');
    if (severity) params.set('severity', severity); else params.delete('severity');
    if (detectionType) params.set('detectionType', detectionType); else params.delete('detectionType');
    if (reviewStatus) params.set('reviewStatus', reviewStatus); else params.delete('reviewStatus');

    // 필터 변경 시 페이지는 0으로 리셋
    params.set('page', '0');

    router.push(`/fds-logs?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">조회 필터</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* 날짜 필터 */}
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

        {/* 사원 ID */}
        <div>
          <Input
            label="사원 ID"
            type="text"
            placeholder="사원 번호 입력"
            value={employeeId}
            onChange={(e) => setEmployeeId(e.target.value)}
          />
        </div>

        {/* 심각도 */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">심각도</label>
          <select
            value={severity}
            onChange={(e) => setSeverity(e.target.value as FdsSeverity | '')}
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
          >
            <option value="">전체 심각도</option>
            <option value="LOW">낮음 (LOW)</option>
            <option value="MEDIUM">중간 (MEDIUM)</option>
            <option value="HIGH">높음 (HIGH)</option>
            <option value="CRITICAL">위험 (CRITICAL)</option>
          </select>
        </div>

        {/* 탐지 유형 */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">탐지 유형</label>
          <select
            value={detectionType}
            onChange={(e) => setDetectionType(e.target.value as FdsDetectionType | '')}
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
          >
            <option value="">전체 유형</option>
            <option value="LOCATION_ANOMALY">위치 이상</option>
            <option value="AMOUNT_ANOMALY">금액 이상</option>
            <option value="VELOCITY_ANOMALY">속도 이상</option>
            <option value="MERCHANT_ANOMALY">가맹점 이상</option>
          </select>
        </div>

        {/* 검토 상태 */}
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">검토 상태</label>
          <select
            value={reviewStatus}
            onChange={(e) => setReviewStatus(e.target.value as FdsReviewStatus | '')}
            className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
          >
            <option value="">전체 상태</option>
            <option value="PENDING">미검토</option>
            <option value="REVIEWED">검토완료</option>
            <option value="FALSE_POSITIVE">오탐</option>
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
