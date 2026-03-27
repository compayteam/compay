'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PaymentDetail, PaymentDetailResponse } from '../model/types';
import { getPaymentDetail } from '../api/get-payment-detail';
import { Badge, BadgeVariant } from '@/shared/ui/badge/badge';

function formatApprovedAt(approvedAt: string | null): string {
  if (!approvedAt) {
    return '1900-01-01';
  }

  const date = new Date(approvedAt);
  return Number.isNaN(date.getTime()) ? 'Pending approval' : date.toLocaleString('ko-KR');
}

function getDepartmentBadgeVariant(department: string): BadgeVariant {
  if (department === 'IT' || department === 'HR') {
    return department;
  }

  return 'DEFAULT';
}

/**
 * 우측에서 슬라이딩되어 나타나는 결제 상세 드로어 컴포넌트
 * @returns {JSX.Element} 결제 상세 드로어
 */
export const PaymentSideDrawer = (): React.ReactNode => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentId = searchParams.get('id');
  const isOpen = Boolean(paymentId);

  const [data, setData] = useState<PaymentDetail | null>(null);
  const [failedPaymentId, setFailedPaymentId] = useState<string | null>(null);

  const handleClose = (): void => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('id');
    router.push(`/payments?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    if (paymentId) {
      getPaymentDetail(paymentId)
        .then((res: PaymentDetailResponse) => {
          setFailedPaymentId(null);
          setData(res.data);
        })
        .catch((err) => {
          console.error(err);
          setFailedPaymentId(paymentId);
          alert('Failed to load payment detail.');
        })
    } else {
      setTimeout(() => setData(null), 300);
    }
  }, [paymentId]);

  const loading = isOpen && failedPaymentId !== paymentId && data?.transaction_id !== paymentId;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-[2px] z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={handleClose}
      />

      <aside
        className={`fixed right-0 top-0 h-full w-full sm:w-[500px] lg:w-[600px] bg-white z-50 shadow-2xl transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <button
              onClick={handleClose}
              className="px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-1"
            >
              Close
            </button>
            <h2 className="text-lg font-bold text-gray-900">결제 상세 내역</h2>
            <div className="w-[70px]" />
          </div>

          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : data ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <section>
                  <p className="text-xs font-bold text-blue-600 mb-2 uppercase tracking-wider">거래 #{data.transaction_id}</p>
                  <h3 className="text-4xl font-black text-gray-900 mb-6">
                    {data.payment.amount.toLocaleString()}
                    <span className="text-xl font-medium text-gray-400 ml-2">{data.payment.currency}</span>
                  </h3>
                  <div className="flex gap-2 mb-8">
                    <Badge variant={data.payment.status as any}>
                      {data.payment.status === 'SETTLED'
                        ? '정산 완료'
                        : data.payment.status === 'APPROVED' || data.payment.status === 'CONFIRMED'
                          ? '승인 완료'
                          : data.payment.status === 'COMPLETED'
                            ? '결제 완료'
                            : data.payment.status === 'PENDING'
                              ? '결제 대기'
                              : data.payment.status === 'REJECTED'
                                ? '반려'
                                : '취소'}
                    </Badge>
                    <Badge variant={getDepartmentBadgeVariant(data.employee.department)}>{data.employee.department}</Badge>
                  </div>
                </section>

                <div className="h-px bg-gray-50" />

                <section className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-gray-400">결제 일시</span>
                    <span className="text-gray-900 font-bold">{formatApprovedAt(data.payment.approved_at)}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-gray-400">가맹점</span>
                    <div className="text-right">
                      <p className="text-gray-900 font-bold">{data.merchant.merchant_name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">MCC 코드: {data.merchant.mcc_id}</p>
                    </div>
                  </div>
                </section>

                <div className="h-px bg-gray-50" />

                <section>
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 bg-blue-600 rounded-full" /> 영수증 내역
                  </h4>
                  <div className="bg-gray-50 rounded-xl p-4 space-y-3">
                    {data.receipt.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700 font-medium">
                          {item.item_name} <span className="text-gray-400 text-xs">x{item.quantity}</span>
                        </span>
                        <span className="text-gray-900 font-bold font-mono">
                          {(item.unit_price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                    <div className="pt-3 border-t border-gray-200 flex justify-between items-center">
                      <span className="text-gray-900 font-bold">합계</span>
                      <span className="text-blue-600 font-black text-lg font-mono">{data.payment.amount.toLocaleString()}</span>
                    </div>
                  </div>
                </section>

                <section className="grid grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-gray-100">
                    <p className="text-xs font-medium text-gray-400 mb-1">결제자</p>
                    <p className="text-gray-900 font-bold">
                      {data.employee.name} {data.employee.position}
                    </p>
                  </div>
                  <div className={`p-4 rounded-xl border ${data.fds.is_flagged ? 'border-red-100 bg-red-50' : 'border-green-100 bg-green-50'}`}>
                    <p className="text-xs font-medium text-gray-400 mb-1">FDS 위험도</p>
                    <p className={`font-black ${data.fds.is_flagged ? 'text-red-600' : 'text-green-600'}`}>
                      {data.fds.severity === 'CRITICAL' ? '심각 (CRITICAL)' : 
                       data.fds.severity === 'HIGH' ? '위험 (HIGH)' : 
                       data.fds.severity === 'MEDIUM' ? '주의 (MEDIUM)' : 
                       data.fds.severity === 'LOW' ? '경고 (LOW)' : 
                       '안전 (SAFE)'}
                    </p>
                  </div>
                </section>
              </div>
            ) : failedPaymentId === paymentId ? (
              <div className="flex items-center justify-center h-full text-sm font-medium text-gray-500">
                Payment detail is unavailable.
              </div>
            ) : null}
          </div>
        </div>
      </aside>
    </>
  );
};
