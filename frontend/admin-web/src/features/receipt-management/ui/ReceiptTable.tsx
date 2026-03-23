'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/shared/ui/table/table';
import { Badge } from '@/shared/ui/badge/badge';
import { ReceiptListItem, ReceiptStatus } from '../model/types';

interface ReceiptTableProps {
  receipts: ReceiptListItem[];
}

/** 영수증 상태에 대응하는 한국어 레이블 맵핑 */
const RECEIPT_STATUS_LABEL: Record<ReceiptStatus | 'COMPOSITE', string> = {
  PENDING: '대기중',
  APPROVED: '승인완료',
  REJECTED: '반려',
  COMPOSITE: '복합 결제',
};

/**
 * 영수증 증빙 내역 목록을 표시하는 테이블 컴포넌트
 * @param {ReceiptTableProps} props - receipts 데이터
 * @returns {JSX.Element} 영수증 목록 테이블
 */
export const ReceiptTable = ({ receipts }: ReceiptTableProps): React.ReactNode => {
  const router = useRouter();

  return (
    <Table className="shadow-sm">
      <TableHeader>
        <TableRow>
          <TableHead>영수증 ID</TableHead>
          <TableHead>직원</TableHead>
          <TableHead>부서</TableHead>
          <TableHead>가맹점</TableHead>
          <TableHead>금액 (원)</TableHead>
          <TableHead>상태</TableHead>
          <TableHead>제출일시</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {receipts.length === 0 ? (
          <TableRow>
            <TableCell
              className="text-center py-10 text-gray-400"
              {...({ colSpan: 7 } as React.TdHTMLAttributes<HTMLTableCellElement>)}
            >
              표시할 영수증 내역이 없습니다.
            </TableCell>
          </TableRow>
        ) : (
          receipts.map((receipt) => (
            <React.Fragment key={`receipt-${receipt.receipt_id}`}>
              <TableRow
                onClick={() => router.push(`/receipts/${receipt.receipt_id}`)}
                className="cursor-pointer hover:bg-gray-50 transition-colors"
              >
                {/* 영수증 ID */}
                <TableCell className="text-blue-600 font-mono font-bold">
                  <span className="hover:underline">#{receipt.receipt_id}</span>
                </TableCell>
                {/* 직원 이름 */}
                <TableCell className="font-medium text-gray-900">
                  {receipt.employee.name}
                </TableCell>
                {/* 부서 배지 */}
                <TableCell>
                  <Badge variant="DEFAULT">{receipt.employee.department}</Badge>
                </TableCell>
                {/* 가맹점 */}
                <TableCell className="font-medium text-gray-900">
                  {receipt.merchant_name}
                </TableCell>
                {/* 금액 */}
                <TableCell className="font-bold text-gray-900">
                  {receipt.amount.toLocaleString()}
                </TableCell>
                {/* 영수증 상태 배지 */}
                <TableCell>
                  <Badge variant={receipt.receipt_status}>
                    {RECEIPT_STATUS_LABEL[receipt.receipt_status]}
                  </Badge>
                </TableCell>
                {/* 제출일시 (하이드레이션 오류 방지를 위해 서버/클라이언트 동일 렌더링) */}
                <TableCell className="text-gray-400 text-xs font-medium">
                  {receipt.submitted_at ? receipt.submitted_at.substring(0, 16) : '-'}
                </TableCell>
              </TableRow>
            </React.Fragment>
          ))
        )}
      </TableBody>
    </Table>
  );
};
