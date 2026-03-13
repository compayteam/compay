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
    <div className="max-w-[1200px] mx-auto relative">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">결제 내역 관리</h1>
        <p className="text-gray-500 font-medium">법인카드의 모든 결제 내역을 모니터링하고 관리할 수 있습니다.</p>
      </div>

      {/* 필터 섹션 */}
      <PaymentFilters />

      {/* 결제 내역 테이블 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <h3 className="font-bold text-gray-900">결제 목록</h3>
          <span className="text-sm font-medium text-gray-500">
            전체 <span className="text-blue-600 font-bold">{data.total_elements}</span>건
          </span>
        </div>
        
        <PaymentTable payments={payments} />
        
        {/* 페이지네이션 컴포넌트 */}
        <PaginationClient 
          currentPage={page}
          totalElements={data.total_elements}
          pageSize={size}
        />
      </div>

      {/* 상세 내역 드로어 (Side Panel) */}
      <Suspense fallback={null}>
        <PaymentSideDrawer />
      </Suspense>
    </div>
  );
}
