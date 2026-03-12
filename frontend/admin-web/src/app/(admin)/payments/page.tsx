import React, { Suspense } from 'react';
import { PaymentTable } from '@/features/payment-management/ui/PaymentTable';
import { PaymentFilters } from '@/features/payment-management/ui/PaymentFilters';
import { PaymentSideDrawer } from '@/features/payment-management/ui/PaymentSideDrawer';
import { getPayments } from '@/features/payment-management/api/get-payments';

/**
 * 결제 내역 목록 페이지
 * @returns {Promise<JSX.Element>} 결제 내역 목록 뷰
 */
export default async function PaymentsPage(): Promise<JSX.Element> {
  // 초기 데이터 페칭 (서버 사이드)
  const { data } = await getPayments({ page: 0, size: 20 });
  const payments = data.content;

  return (
    <div className="max-w-[1200px] mx-auto relative">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">결제 내역 관리</h1>
        <p className="text-gray-500 font-medium">법인카드의 모든 결제 내역을 모니터링하고 관리할 수 있습니다.</p>
      </div>

      {/* 필터 섹션 */}
      <PaymentFilters onFilterChange={() => {}} />

      {/* 결제 내역 테이블 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-10">
        <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
          <h3 className="font-bold text-gray-900">결제 목록</h3>
          <span className="text-sm font-medium text-gray-500">
            전체 <span className="text-blue-600 font-bold">{data.total_elements}</span>건
          </span>
        </div>
        <PaymentTable payments={payments} />
        
        {/* 페이징 (Mock) */}
        <div className="p-6 flex items-center justify-center border-t border-gray-50">
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">◀</button>
            <button className="w-10 h-10 rounded-lg bg-blue-600 text-white font-bold shadow-sm shadow-blue-100">1</button>
            {[2, 3, 4, 5].map(n => (
              <button key={n} className="w-10 h-10 rounded-lg border border-gray-100 text-gray-500 font-medium hover:bg-gray-50 transition-colors">{n}</button>
            ))}
            <button className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors">▶</button>
          </div>
        </div>
      </div>

      {/* 상세 내역 드로어 (Side Panel) */}
      <Suspense fallback={null}>
        <PaymentSideDrawer />
      </Suspense>
    </div>
  );
}
