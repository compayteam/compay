import React from 'react';
import Link from 'next/link';
import { getReceiptDetail } from '@/features/receipt-management/api/get-receipt-detail';
import { ReceiptDetailView } from '@/features/receipt-management/ui/ReceiptDetailView';
import { ReceiptReviewPanel } from '@/features/receipt-management/ui/ReceiptReviewPanel';

interface PageProps {
  params: Promise<{ receiptId: string }>;
}

/**
 * 영수증 증빙 상세 페이지
 * @param {PageProps} props - 페이지 파라미터
 * @returns {Promise<JSX.Element>} 영수증 증빙 상세 뷰
 */
export default async function ReceiptDetailPage({ params }: PageProps): Promise<React.ReactNode> {
  const { receiptId } = await params;
  const { data } = await getReceiptDetail(receiptId);

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <Link href="/receipts" className="hover:text-blue-600 transition-colors font-medium">
              영수증 증빙 내역
            </Link>
            <span className="text-xs">▶</span>
            <span className="text-gray-900 font-bold">상세 정보</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">영수증 증빙 상세</h1>
        </div>

        <Link
          href="/receipts"
          className="px-6 py-2.5 bg-white border border-gray-200 text-gray-600 font-bold rounded-xl hover:bg-gray-50 transition-all flex items-center gap-2"
        >
          <span>◀</span> 목록으로 돌아가기
        </Link>
      </div>

      <ReceiptDetailView data={data}>
        <ReceiptReviewPanel receiptId={data.receipt_id} currentStatus={data.receipt_status} />
      </ReceiptDetailView>
    </div>
  );
}
