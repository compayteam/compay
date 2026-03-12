import React from 'react';
import Link from 'next/link';
import { getPaymentDetail } from '@/features/payment-management/api/get-payment-detail';
import { PaymentDetailView } from '@/features/payment-management/ui/PaymentDetailView';

interface PageProps {
  params: Promise<{ paymentId: string }>;
}

/**
 * 결제 상세 페이지
 * @param {PageProps} props - 페이지 파라미터
 * @returns {Promise<JSX.Element>} 결제 상세 페이지 뷰
 */
export default async function PaymentDetailPage({ params }: PageProps): Promise<JSX.Element> {
  const paymentId = (await params).paymentId;
  const { data } = await getPaymentDetail(parseInt(paymentId, 10));

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <Link href="/payments" className="hover:text-blue-600 transition-colors font-medium">결제 내역 관리</Link>
            <span className="text-xs">▶</span>
            <span className="text-gray-900 font-bold">상세 정보</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">결제 상세 정보</h1>
        </div>
        
        <Link 
          href="/payments"
          className="px-6 py-2.5 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all flex items-center gap-2"
        >
          <span>◀</span> 목록으로 돌아가기
        </Link>
      </div>

      {/* 상세 뷰 컴포넌트 */}
      <PaymentDetailView data={data} />
    </div>
  );
}
