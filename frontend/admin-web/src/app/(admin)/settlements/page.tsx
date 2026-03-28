import React, { Suspense } from 'react';
import { getSettlementRuns } from '@/services/settlement.service';
import { SettlementHistoryTable } from '@/features/settlement-management/ui/SettlementHistoryTable';
import { SettlementSideDrawer } from '@/features/settlement-management/ui/SettlementSideDrawer';
import { ManualDownload } from '@/features/settlement-management/ui/ManualDownload';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

/**
 * 정산 관리 페이지
 * 배치 실행 이력 모니터링 및 ERP 파일 다운로드 제공
 */
export default async function SettlementsPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;
  
  // 쿼리 파라미터 파싱
  const page = typeof params.page === 'string' ? parseInt(params.page, 10) : 0;
  const size = typeof params.size === 'string' ? parseInt(params.size, 10) : 20;

  // 데이터 페칭 (서버 사이드)
  const { content: runs, totalElements } = await getSettlementRuns(page, size);

  return (
    <div className="max-w-[1400px] mx-auto pb-20 relative px-4 lg:px-0">
      <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-500">
        <h1 className="text-2xl font-bold text-gray-900">정산 관리</h1>
        <p className="text-gray-500 font-medium">배치 작업 실행 이력을 모니터링하고 생성된 ERP 파일을 확인합니다.</p>
      </div>

      {/* 수동 다운로드 섹션 */}
      <ManualDownload />

      {/* 실행 이력 테이블 섹션 */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[500px] animate-in slide-in-from-bottom-4 duration-500 mb-6">
        <div className="p-6 border-b border-gray-50 flex flex-col sm:flex-row sm:items-center justify-between bg-gray-50/30 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-1 h-6 bg-blue-600 rounded-full" />
            <h3 className="font-bold text-gray-900 text-lg">배치 실행 이력</h3>
          </div>
          <div className="flex items-center gap-3 px-4 py-2 bg-white rounded-lg border border-gray-100 text-sm">
            <span className="font-medium text-gray-500">총 기록</span>
            <span className="font-bold text-gray-900">{totalElements}건</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-x-auto">
          <SettlementHistoryTable runs={runs} />
        </div>
      </div>

      {/* 상세 내역 드로어 */}
      <Suspense fallback={null}>
        <SettlementSideDrawer />
      </Suspense>

      {/* 안내 문구 */}
      <div className="mt-8 p-6 bg-blue-50/50 rounded-2xl border border-blue-100/50">
        <h4 className="flex items-center gap-2 font-bold text-blue-900 mb-2">
          <span className="text-lg">💡</span> 정산 프로세스 안내
        </h4>
        <ul className="text-sm text-blue-700 space-y-2 opacity-80">
          <li>• 매일 정해진 시간에 'CONFIRMED' 상태의 거래를 'SETTLED'로 전화하는 배치 작업이 수행됩니다.</li>
          <li>• 작업 완료 후 부서별 집계 정합성이 검증되며, 결과가 S3에 ERP 전송용 CSV 파일로 저장됩니다.</li>
          <li>• 상세 보기 버튼을 클릭하여 부서별 집계 검증 결과를 확인할 수 있습니다.</li>
        </ul>
      </div>
    </div>
  );
}
