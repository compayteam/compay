import React from 'react';
import { PaymentDetail } from '../model/types';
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

interface PaymentDetailViewProps {
  data: PaymentDetail;
}

/**
 * 결제 상세 내역을 시각적으로 보여주는 뷰 컴포넌트
 * @param {PaymentDetailViewProps} props - 상세 데이터
 * @returns {JSX.Element} 결제 상세 뷰
 */
export const PaymentDetailView = ({ data }: PaymentDetailViewProps): React.ReactNode => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-6">
        <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <div className="flex justify-between items-start mb-8">
            <div>
              <p className="text-sm font-bold text-blue-600 mb-1">거래 #{data.transaction_id}</p>
              <h2 className="text-3xl font-bold text-gray-900">
                {data.payment.amount.toLocaleString()} <span className="text-xl font-medium text-gray-500">{data.payment.currency}</span>
              </h2>
            </div>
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
          </div>

          <div className="grid grid-cols-2 gap-8 border-t border-gray-50 pt-8">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">결제 일시</p>
              <p className="text-gray-900 font-semibold">{formatApprovedAt(data.payment.approved_at)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-400 mb-2">가맹점</p>
              <p className="text-gray-900 font-semibold">{data.merchant.merchant_name}</p>
              <p className="text-xs text-gray-400 mt-1">MCC 코드: {data.merchant.mcc_id}</p>
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-8 py-5 border-b border-gray-50 bg-gray-50/30">
            <h3 className="font-bold text-gray-900">영수증 항목 내역</h3>
          </div>
          <div className="p-8">
            <table className="w-full">
              <thead>
                <tr className="text-left border-b border-gray-100">
                  <th className="pb-4 text-sm font-medium text-gray-400">항목명</th>
                  <th className="pb-4 text-sm font-medium text-gray-400 text-center">수량</th>
                  <th className="pb-4 text-sm font-medium text-gray-400 text-right">단가</th>
                  <th className="pb-4 text-sm font-medium text-gray-400 text-right">금액</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.receipt.items.map((item, idx) => (
                  <tr key={idx} className="group">
                    <td className="py-4 font-medium text-gray-900">{item.item_name}</td>
                    <td className="py-4 text-center text-gray-600">{item.quantity}</td>
                    <td className="py-4 text-right text-gray-600 font-mono">{item.unit_price.toLocaleString()}</td>
                    <td className="py-4 text-right font-bold text-gray-900 font-mono">{(item.unit_price * item.quantity).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colSpan={3} className="pt-6 text-right font-medium text-gray-500">합계</td>
                  <td className="pt-6 text-right text-xl font-bold text-blue-600 font-mono">{data.payment.amount.toLocaleString()}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>

      <div className="space-y-6">
        <section className="bg-white rounded-2xl border border-gray-100 p-8 shadow-sm">
          <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span className="text-blue-600">●</span> 결제자 정보
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-gray-400 font-medium text-sm">이름</span>
              <span className="text-gray-900 font-bold">{data.employee.name}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-gray-400 font-medium text-sm">사번</span>
              <span className="text-gray-900 font-semibold">{data.employee.employee_id}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-gray-50">
              <span className="text-gray-400 font-medium text-sm">부서</span>
              <Badge variant={getDepartmentBadgeVariant(data.employee.department)}>{data.employee.department}</Badge>
            </div>
            <div className="flex justify-between items-center py-3">
              <span className="text-gray-400 font-medium text-sm">직급</span>
              <span className="text-gray-900 font-semibold">{data.employee.position}</span>
            </div>
          </div>
        </section>

        <section className={`rounded-2xl border p-8 shadow-sm ${data.fds.is_flagged ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
          <h3 className={`font-bold mb-6 flex items-center gap-2 ${data.fds.is_flagged ? 'text-red-900' : 'text-green-900'}`}>
            <span>!</span> FDS 위험도 분석
          </h3>
          <div className="text-center py-4">
            <div className={`text-4xl font-black mb-2 ${
              data.fds.severity === 'HIGH' || data.fds.severity === 'CRITICAL' ? 'text-red-600' : 
              data.fds.severity === 'MEDIUM' ? 'text-amber-500' : 
              data.fds.severity === 'LOW' ? 'text-blue-600' : 
              'text-green-600'
            }`}>
              {data.fds.severity === 'CRITICAL' ? '심각' : 
               data.fds.severity === 'HIGH' ? '위험' : 
               data.fds.severity === 'MEDIUM' ? '주의' : 
               data.fds.severity === 'LOW' ? '경고' : 
               '안전'}
            </div>
            <p className={`text-sm font-medium ${data.fds.is_flagged ? 'text-red-600' : 'text-green-700'}`}>
              {data.fds.is_flagged ? '이상 징후가 감지되었습니다.' : '안전한 결제로 분석되었습니다.'}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
