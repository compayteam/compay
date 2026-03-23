'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { exportReceipts } from '../api/export-receipts';
import { ExportReceiptsParams, ReceiptStatus } from '../model/types';

/**
 * 영수증 증빙 내역을 CSV 또는 Excel로 내보내는 버튼 컴포넌트.
 * 현재 URL의 from, to, status 필터를 그대로 활용하며,
 * 포맷(csv/excel)을 선택하여 파일을 다운로드합니다.
 */
export const ReceiptExportButton = (): React.ReactNode => {
  const searchParams = useSearchParams();

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [format, setFormat] = useState<'csv' | 'excel'>('excel');

  /**
   * 내보내기 실행 함수.
   * from, to가 없으면 사용자에게 경고를 표시합니다.
   */
  const handleExport = async (): Promise<void> => {
    const from = searchParams.get('from');
    const to = searchParams.get('to');

    const statusParam = searchParams.get('status');
    // status 파라미터가 유효한 ReceiptStatus인지 확인
    const validStatuses: ReceiptStatus[] = ['PENDING', 'APPROVED', 'REJECTED'];
    const status: ReceiptStatus | undefined =
      statusParam && (validStatuses as string[]).includes(statusParam)
        ? (statusParam as ReceiptStatus)
        : undefined;

    setIsLoading(true);
    try {
      const params: ExportReceiptsParams = { from, to, status, format };
      const blob = await exportReceipts(params);

      // 다운로드 링크 생성 후 클릭하여 파일 저장
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      // 파일명: receipts_<from>_<to>.<확장자> (from/to 가 없으면 'all' 적용)
      const downloadFrom = from || 'all';
      const downloadTo = to || 'all';
      anchor.download = `receipts_${downloadFrom}_${downloadTo}.${format === 'excel' ? 'xlsx' : 'csv'}`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    } catch {
      alert('파일 내보내기에 실패했습니다. 다시 시도해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* 포맷 선택 드롭다운 */}
      <select
        value={format}
        onChange={(e) => setFormat(e.target.value as 'csv' | 'excel')}
        className="h-9 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all"
        disabled={isLoading}
      >
        <option value="excel">Excel (.xlsx)</option>
        <option value="csv">CSV (.csv)</option>
      </select>

      {/* 내보내기 버튼 */}
      <button
        onClick={handleExport}
        disabled={isLoading}
        className="flex items-center gap-1.5 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors shadow-sm shadow-green-100 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <span className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            내보내는 중...
          </>
        ) : (
          <>
            ↓ 내보내기
          </>
        )}
      </button>
    </div>
  );
};
