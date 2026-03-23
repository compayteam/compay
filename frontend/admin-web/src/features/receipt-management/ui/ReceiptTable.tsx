'use client';

import React from 'react';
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
  const [expandedRows, setExpandedRows] = React.useState<Record<number, boolean>>({});

  const toggleRow = (id: number) => {
    setExpandedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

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
                onClick={() => receipt.receipt_status === 'COMPOSITE' && toggleRow(receipt.receipt_id)}
                className={receipt.receipt_status === 'COMPOSITE' ? 'cursor-pointer hover:bg-gray-50 transition-colors' : ''}
              >
                {/* 영수증 ID */}
              <TableCell className="text-blue-600 font-mono font-bold">
                #{receipt.receipt_id}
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
            {/* 복합 결제인 경우 표시되는 확장 행 (상세 트랜잭션 목록) */}
            {expandedRows[receipt.receipt_id] && receipt.receipt_status === 'COMPOSITE' && (
              <TableRow className="bg-slate-50 border-b-0 border-t-0">
                <TableCell colSpan={7} className="p-0">
                  <div className="py-3 px-6 ml-8 my-2 border-l-2 border-purple-300 bg-white shadow-sm rounded-r-lg">
                    <div className="flex items-center mb-2">
                      <span className="text-sm font-semibold text-gray-700">연관 결제 내역</span>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs text-left text-gray-600">
                        <thead>
                          <tr className="text-gray-400 border-b border-gray-100 uppercase tracking-wide">
                            <th className="font-medium pb-2 pt-1 min-w-[120px]">결제 일시</th>
                            <th className="font-medium pb-2 pt-1 w-24 text-center">결제 ID</th>
                            <th className="font-medium pb-2 pt-1 w-32 text-right">금액 (원)</th>
                            <th className="font-medium pb-2 pt-1 w-24 text-center">상태</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {receipt.transactions?.map((tx) => (
                            <tr key={`tx-${tx.transaction_id}`} className="hover:bg-gray-50/50 transition-colors">
                              <td className="py-2.5 whitespace-nowrap">
                                {tx.approved_at ? tx.approved_at.substring(0, 16) : '-'}
                              </td>
                              <td className="py-2.5 font-mono text-gray-500 text-center">#{tx.transaction_id}</td>
                              <td className="py-2.5 font-semibold text-gray-800 text-right pr-2">
                                {tx.amount.toLocaleString()}
                              </td>
                              <td className="py-2.5 text-center">
                                <Badge variant={tx.status}>{RECEIPT_STATUS_LABEL[tx.status]}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            )}
            </React.Fragment>
          ))
        )}
      </TableBody>
    </Table>
  );
};
