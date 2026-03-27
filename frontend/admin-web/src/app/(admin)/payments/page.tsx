import React, { Suspense } from 'react';
import { PaymentTable } from '@/features/payment-management/ui/PaymentTable';
import { PaymentFilters } from '@/features/payment-management/ui/PaymentFilters';
import { PaymentSideDrawer } from '@/features/payment-management/ui/PaymentSideDrawer';
import { getPayments } from '@/features/payment-management/api/get-payments';
import { Pagination } from '@/shared/ui/pagination/pagination';
import { PaginationClient } from '@/features/payment-management/ui/PaginationClient';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

/**
 * 결제 내역 목록 페이지
 * @returns {Promise<React.ReactNode>} 결제 내역 목록 뷰
 */
export default async function PaymentsPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;
  
  // 쿼리 파라미터 파싱
  const page = typeof params.page === 'string' ? parseInt(params.page, 10) : 0;
  const size = typeof params.size === 'string' ? parseInt(params.size, 10) : 20;
  const employeeId = typeof params.employeeId === 'string' ? params.employeeId : undefined;
  const status = typeof params.status === 'string' ? params.status : undefined;
  const from = typeof params.from === 'string' ? params.from : undefined;
  const to = typeof params.to === 'string' ? params.to : undefined;

  // 데이터 페칭 (서버 사이드)
  const { data } = await getPayments({ 
    page, 
    size, 
    employeeId, 
    status, 
    from, 
    to 
  });
  
  const payments = data.content;

  return (
    <div className="max-w-[1400px] mx-auto pb-20 relative">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">결제 내역 관리</h1>
        <p className="text-gray-500 font-medium">법인카드의 모든 결제 내역을 모니터링하고 관리할 수 있습니다.</p>
      </div>

      {/* 필터 섹션 */}
      <Suspense fallback={null}>
        <PaymentFilters />
      </Suspense>

      {/* 결제 내역 테이블 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[600px] animate-in slide-in-from-bottom-4 duration-500 mb-6">
        <div className="p-6 border-b border-gray-50 flex flex-col lg:flex-row lg:items-center justify-between bg-gray-50/30 gap-6">
          <div className="flex items-center gap-4">
            <h3 className="font-bold text-gray-900 text-lg">결제 목록</h3>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-gray-100 text-sm">
              <span className="font-medium text-gray-500">전체</span>
              <span className="font-bold text-gray-900">{data.total_elements}</span>
            </div>
          </div>
        </div>
        
        <div className="flex-1">
          <PaymentTable payments={payments} />
        </div>
      </div>
        
      {/* 페이지네이션 컴포넌트 */}
      <Suspense fallback={null}>
        <PaginationClient 
          currentPage={page}
          totalElements={data.total_elements}
          pageSize={size}
        />
      </Suspense>

      {/* 상세 내역 드로어 (Side Panel) */}
      <Suspense fallback={null}>
        <PaymentSideDrawer />
      </Suspense>
    </div>
  );
}
