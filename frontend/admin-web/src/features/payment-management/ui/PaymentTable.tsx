'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/shared/ui/table/table';
import { Badge } from '@/shared/ui/badge/badge';
import { PaymentHistory } from '../model/types';

interface PaymentTableProps {
  payments: PaymentHistory[];
}

/**
 * 결제 내역 목록을 표시하는 테이블 컴포넌트
 * @param {PaymentTableProps} props - payments 데이터
 * @returns {JSX.Element} 결제 내역 테이블
 */
export const PaymentTable = ({ payments }: PaymentTableProps): React.ReactNode => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleRowClick = (transactionId: string): void => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('id', transactionId); // transactionId is already a string, no need for .toString()
    router.push(`/payments?${params.toString()}`, { scroll: false });
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>거래 ID</TableHead>
          <TableHead>내역</TableHead>
          <TableHead>금액 (원)</TableHead>
          <TableHead>부서</TableHead>
          <TableHead>사원 ID</TableHead>
          <TableHead>상태</TableHead>
          <TableHead>승인일시</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {payments.length === 0 ? (
          <TableRow>
            <TableCell className="text-center py-10 text-gray-400" {...({ colSpan: 7 } as any)}>
              표시할 결제 내역이 없습니다.
            </TableCell>
          </TableRow>
        ) : (
          payments.map((payment) => (
            <TableRow 
              key={payment.transaction_id}
              onClick={() => handleRowClick(payment.transaction_id)}
              className="cursor-pointer hover:bg-blue-50/50 transition-colors"
            >
              <TableCell className="text-blue-600 font-mono font-bold">
                #{payment.transaction_id}
              </TableCell>
              <TableCell className="font-medium text-gray-900">
                {payment.merchant_name}
              </TableCell>
              <TableCell className="font-bold text-gray-900">
                {payment.amount.toLocaleString()}
              </TableCell>
              <TableCell>
                <Badge variant={payment.department_name as any}>
                  {payment.department_name}
                </Badge>
              </TableCell>
              <TableCell className="text-gray-500 font-medium">
                {payment.employee_id}
              </TableCell>
              <TableCell>
                <Badge variant={payment.status as any}>
                  {payment.status === 'SETTLED' ? '정산 완료' :
                   payment.status === 'APPROVED' || payment.status === 'CONFIRMED' ? '승인 완료' :
                   payment.status === 'COMPLETED' ? '결제 완료' :
                   payment.status === 'PENDING' ? '결제 대기' :
                   payment.status === 'REJECTED' ? '반려' : '취소'}
                </Badge>
              </TableCell>
              <TableCell className="text-gray-400 text-xs font-medium">
                {payment.approved_at ? new Date(payment.approved_at).toLocaleString('ko-KR') : '1900-01-01'}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
