'use client';

import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/shared/ui/table/table';
import { Badge } from '@/shared/ui/badge/badge';
import { SettlementRun } from '@/services/settlement.service';
import { useRouter, useSearchParams } from 'next/navigation';

interface SettlementHistoryTableProps {
  runs: SettlementRun[];
}

/**
 * 정산 실행 이력 테이블 컴포넌트
 */
export const SettlementHistoryTable = ({ runs }: SettlementHistoryTableProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleDownload = async (runId: string) => {
    try {
      const response = await fetch(`/api/v1/admin/settlements/${runId}/download`);
      const data = await response.json();

      if (data.downloadUrl) {
        window.open(data.downloadUrl, '_blank');
      } else {
        alert(data.message || '다운로드 링크를 생성할 수 없습니다.');
      }
    } catch (error) {
      console.error('Download error:', error);
      alert('다운로드 중 오류가 발생했습니다.');
    }
  };

  const handleShowDetail = (runId: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('runId', runId);
    router.push(`/settlements?${params.toString()}`, { scroll: false });
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>실행 ID</TableHead>
          <TableHead>상태</TableHead>
          <TableHead>처리 건수</TableHead>
          <TableHead>시작 일시</TableHead>
          <TableHead>종료 일시</TableHead>
          <TableHead className="text-right">관리</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {runs.length === 0 ? (
          <TableRow>
            <TableCell colSpan={7} className="text-center py-10 text-gray-500">
              실행 이력이 없습니다.
            </TableCell>
          </TableRow>
        ) : (
          runs.map((run) => (
            <TableRow key={run.id}>
              <TableCell className="font-mono text-xs">{run.id}</TableCell>
              <TableCell>
                <Badge variant={run.status as any}>
                  {run.status === 'SUCCESS' ? '성공' : run.status === 'FAILED' ? '실패' : '진행중'}
                </Badge>
              </TableCell>
              <TableCell>{run.processedCount.toLocaleString()}건</TableCell>
              <TableCell className="text-xs text-gray-500">{formatDate(run.startedAt)}</TableCell>
              <TableCell className="text-xs text-gray-500">{formatDate(run.finishedAt)}</TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => handleShowDetail(run.id)}
                    className="inline-flex items-center px-3 py-1 text-xs font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  >
                    상세 보기
                  </button>
                  {run.status === 'SUCCESS' && run.targetDate && (
                    <button
                      onClick={() => handleDownload(run.id)}
                      className="inline-flex items-center px-3 py-1 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors"
                    >
                      ERP 다운로드
                    </button>
                  )}
                </div>
                {run.status === 'FAILED' && (
                  <span className="text-xs text-red-500 block mt-1 cursor-help" title={run.errorMessage || '알 수 없는 오류'}>
                    오류 발생
                  </span>
                )}
              </TableCell>
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  );
};
