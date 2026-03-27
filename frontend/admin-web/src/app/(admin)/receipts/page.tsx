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
    <div className="max-w-[1400px] mx-auto pb-20 relative">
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
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[600px] animate-in slide-in-from-bottom-4 duration-500 mb-6">
        {/* 테이블 헤더: 건수 + 내보내기 버튼 */}
        <div className="p-6 border-b border-gray-50 flex flex-col lg:flex-row lg:items-center justify-between bg-gray-50/30 gap-6">
          <div className="flex items-center gap-4">
            <h3 className="font-bold text-gray-900 text-lg">영수증 목록</h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-gray-100 text-sm">
              <span className="font-medium text-gray-500">전체</span>
              <span className="font-bold text-gray-900">{data.total_elements}</span>
            </div>
            {/* CSV/Excel 내보내기 버튼 */}
            <Suspense fallback={null}>
              <ReceiptExportButton />
            </Suspense>
          </div>
        </div>

        <div className="flex-1">
          <ReceiptTable receipts={data.content} />
        </div>
      </div>

      {/* 페이지네이션 */}
      <Suspense fallback={null}>
        <PaginationClient
          currentPage={page}
          totalElements={data.total_elements}
          pageSize={size}
        />
      </Suspense>
    </div>
  );
}
