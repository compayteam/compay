import React, { Suspense } from 'react';
import { getFdsLogs } from '@/features/fds-log-management/api/get-fds-logs';
import { FdsLogFilters } from '@/features/fds-log-management/ui/FdsLogFilters';
import { FdsLogTable } from '@/features/fds-log-management/ui/FdsLogTable';
import { PaginationClient } from '@/features/fds-log-management/ui/PaginationClient';
import {
  FdsSeverity,
  FdsDetectionType,
  FdsReviewStatus,
} from '@/features/fcds-log-management/model/types';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

/** 유효한 FDS 심각도 목록 */
const VALID_SEVERITIES: FdsSeverity[] = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

/** 유효한 FDS 탐지 유형 목록 */
const VALID_DETECTION_TYPES: FdsDetectionType[] = [
  'LOCATION_ANOMALY',
  'AMOUNT_ANOMALY',
  'VELOCITY_ANOMALY',
  'MERCHANT_ANOMALY',
];

/** 유효한 FDS 검토 상태 목록 */
const VALID_REVIEW_STATUSES: FdsReviewStatus[] = ['PENDING', 'REVIEWED', 'FALSE_POSITIVE'];

/**
 * 이상 결제 로그 목록 페이지 (SSR)
 * @returns {Promise<React.ReactNode>} 이상 결제 로그 뷰
 */
export default async function FdsLogsPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;

  // 쿼리 파라미터 파싱
  const page = typeof params.page === 'string' ? parseInt(params.page, 10) : 0;
  const size = typeof params.size === 'string' ? parseInt(params.size, 10) : 20;
  const from = typeof params.from === 'string' ? params.from : undefined;
  const to = typeof params.to === 'string' ? params.to : undefined;
  const employeeId =
    typeof params.employeeId === 'string' ? parseInt(params.employeeId, 10) : undefined;

  // 유효한 enum 값인지 검증 후 파싱
  const severity =
    typeof params.severity === 'string' &&
    (VALID_SEVERITIES as string[]).includes(params.severity)
      ? (params.severity as FdsSeverity)
      : undefined;

  const detectionType =
    typeof params.detectionType === 'string' &&
    (VALID_DETECTION_TYPES as string[]).includes(params.detectionType)
      ? (params.detectionType as FdsDetectionType)
      : undefined;

  const reviewStatus =
    typeof params.reviewStatus === 'string' &&
    (VALID_REVIEW_STATUSES as string[]).includes(params.reviewStatus)
      ? (params.reviewStatus as FdsReviewStatus)
      : undefined;

  // 데이터 페칭 (서버 사이드)
  const { data } = await getFdsLogs({
    page,
    size,
    from,
    to,
    employeeId,
    severity,
    detectionType,
    reviewStatus,
  });

  return (
    <div className="max-w-[1400px] mx-auto relative">
      {/* 페이지 헤더 */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">이상 결제 로그</h1>
        <p className="text-gray-500 font-medium">
          FDS 시스템이 감지한 이상 결제 내역을 조회하고 검토할 수 있습니다.
        </p>
      </div>

      {/* 필터 섹션 */}
      <Suspense fallback={null}>
        <FdsLogFilters />
      </Suspense>

      {/* FDS 로그 테이블 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-gray-900">이상 결제 로그 목록</h3>
            <span className="text-sm font-medium text-gray-500">
              전체 <span className="text-blue-600 font-bold">{data.total_elements}</span>건
            </span>
          </div>
        </div>

        <FdsLogTable logs={data.content} />

        {/* 페이지네이션 */}
        <Suspense fallback={null}>
          <PaginationClient
            currentPage={page}
            totalElements={data.total_elements}
            pageSize={size}
          />
        </Suspense>
      </div>
    </div>
  );
}
