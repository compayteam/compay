import React, { Suspense } from 'react';
import { getReceipts } from '@/features/receipt-management/api/get-receipts';
import { ReceiptFilters } from '@/features/receipt-management/ui/ReceiptFilters';
import { ReceiptTable } from '@/features/receipt-management/ui/ReceiptTable';
import { ReceiptExportButton } from '@/features/receipt-management/ui/ReceiptExportButton';
import { PaginationClient } from '@/features/receipt-management/ui/PaginationClient';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

/**
 * 영수증 증빙 내역 목록 페이지 (SSR)
 * @returns {Promise<React.ReactNode>} 영수증 증빙 내역 뷰
 */
export default async function ReceiptsPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;

  // 쿼리 파라미터 파싱
  const page = typeof params.page === 'string' ? parseInt(params.page, 10) : 0;
  const size = typeof params.size === 'string' ? parseInt(params.size, 10) : 20;
  const from = typeof params.from === 'string' ? params.from : undefined;
  const to = typeof params.to === 'string' ? params.to : undefined;
  const employeeId =
    typeof params.employeeId === 'string' ? parseInt(params.employeeId, 10) : undefined;
  const status =
    typeof params.status === 'string'
      ? (params.status as 'PENDING' | 'APPROVED' | 'REJECTED')
      : undefined;

  // 데이터 페칭 (서버 사이드)
  const { data } = await getReceipts({ page, size, from, to, employeeId, status });

  return (
    <div className="max-w-[1400px] mx-auto relative">
      {/* 페이지 헤더 */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">영수증 증빙 내역</h1>
        <p className="text-gray-500 font-medium">
          제출된 영수증의 증빙 내역을 조회하고 내보낼 수 있습니다.
        </p>
      </div>

      {/* 필터 섹션 */}
      <Suspense fallback={null}>
        <ReceiptFilters />
      </Suspense>

      {/* 영수증 목록 테이블 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
        {/* 테이블 헤더: 건수 + 내보내기 버튼 */}
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <div className="flex items-center gap-3">
            <h3 className="font-bold text-gray-900">영수증 목록</h3>
            <span className="text-sm font-medium text-gray-500">
              전체 <span className="text-blue-600 font-bold">{data.total_elements}</span>건
            </span>
          </div>
          {/* CSV/Excel 내보내기 버튼 */}
          <Suspense fallback={null}>
            <ReceiptExportButton />
          </Suspense>
        </div>

        <ReceiptTable receipts={data.content} />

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
