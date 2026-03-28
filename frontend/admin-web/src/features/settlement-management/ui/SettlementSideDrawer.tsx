'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Badge } from '@/shared/ui/badge/badge';
import { SettlementRun } from '@/services/settlement.service';

/**
 * 정산 상세 내역 드로어 컴포넌트
 */
export const SettlementSideDrawer = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const runId = searchParams.get('runId');
  const isOpen = Boolean(runId);

  const [data, setData] = useState<SettlementRun | null>(null);
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('runId');
    router.push(`/settlements?${params.toString()}`, { scroll: false });
  };

  useEffect(() => {
    if (runId) {
      setLoading(true);
      fetch(`/api/v1/admin/settlements/${runId}`)
        .then((res) => res.json())
        .then((res) => {
          setData(res.data);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
          alert('Failed to load settlement detail.');
        });
    } else {
      // 드로어가 닫힐 때 데이터 초기화 (애니메이션이 끝난 후)
      setTimeout(() => setData(null), 300);
    }
  }, [runId]);

  const getEstimatedTargetDate = (run: SettlementRun) => {
    if (run.targetDate) return run.targetDate;
    const started = new Date(run.startedAt);
    started.setDate(started.getDate() - 1);
    return started.toISOString().split('T')[0];
  };

  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '-';
    return new Date(dateStr).toLocaleString('ko-KR');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/20 backdrop-blur-[2px] z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={handleClose}
      />

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 h-full w-full sm:w-[500px] lg:w-[600px] bg-white z-50 shadow-2xl transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <button
              onClick={handleClose}
              className="px-4 py-2 text-sm font-bold text-blue-600 hover:bg-blue-50 rounded-lg transition-colors flex items-center gap-1"
            >
              닫기
            </button>
            <h2 className="text-lg font-bold text-gray-900">정산 상세 내역</h2>
            <div className="w-[70px]" />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : data ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500">
                <section>
                  <p className="text-xs font-bold text-blue-600 mb-2 uppercase tracking-wider">실행 ID #{data.id}</p>
                  <h3 className="text-3xl font-black text-gray-900 mb-4">
                    {data.targetDate || getEstimatedTargetDate(data)}
                    <span className="text-lg font-medium text-gray-400 ml-2 text-primary">
                      {data.targetDate ? '정산 결과' : '정산 결과 (추정)'}
                    </span>
                  </h3>
                  <div className="flex gap-2">
                    <Badge variant={data.status as any}>
                      {data.status === 'SUCCESS' ? '성공' : data.status === 'FAILED' ? '실패' : '진행중'}
                    </Badge>
                    {data.status === 'SUCCESS' && (
                      <button
                        onClick={() => {
                          fetch(`/api/v1/admin/settlements/${data.id}/download`)
                            .then(res => res.json())
                            .then(res => {
                              if (res.downloadUrl) window.open(res.downloadUrl, '_blank');
                              else alert(res.message);
                            });
                        }}
                        className="inline-flex items-center px-3 py-1 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-full transition-colors border border-indigo-100"
                      >
                        ERP 파일 다운로드
                      </button>
                    )}
                  </div>
                  {!data.targetDate && (
                    <p className="mt-2 text-xs text-gray-400 italic">
                      * 대상 날짜 정보가 없어 실행 시작일 기준(D-1)으로 파일을 조회합니다.
                    </p>
                  )}
                </section>

                <div className="h-px bg-gray-50" />

                <section className="space-y-4">
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-gray-400">처리 건수</span>
                    <span className="text-gray-900 font-bold">{data.processedCount.toLocaleString()}건</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-gray-400">시작 일시</span>
                    <span className="text-gray-900 font-bold text-sm">{formatDate(data.startedAt)}</span>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-sm font-medium text-gray-400">종료 일시</span>
                    <span className="text-gray-900 font-bold text-sm">{formatDate(data.finishedAt)}</span>
                  </div>
                </section>

                {data.errorMessage && (
                  <section className="p-4 bg-red-50 border border-red-100 rounded-xl">
                    <h4 className="text-sm font-bold text-red-600 mb-2">오류 내용</h4>
                    <p className="text-sm text-red-500 font-mono break-all">{data.errorMessage}</p>
                  </section>
                )}

                <div className="h-px bg-gray-50" />

                {/* Aggregation Results */}
                <section>
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="w-1 h-4 bg-blue-600 rounded-full" /> 부서별 집계 검증
                  </h4>
                  {data.jobMetadata ? (
                    <div className="space-y-4">
                      {JSON.parse(data.jobMetadata).map((item: any, idx: number) => (
                        <div key={idx} className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                          <div className="flex justify-between items-center mb-3">
                            <span className="font-bold text-gray-900">{item.departmentName}</span>
                            <Badge variant={item.isMatch ? 'SUCCESS' : 'FAILED'}>
                              {item.isMatch ? '정상' : '불일치'}
                            </Badge>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-xs text-gray-500">
                            <div>
                              <p className="mb-1">카드 합계</p>
                              <p className="text-sm font-bold text-gray-900 font-mono">
                                {item.cardTotal.toLocaleString()}
                              </p>
                            </div>
                            <div>
                              <p className="mb-1">사원 합계</p>
                              <p className="text-sm font-bold text-gray-900 font-mono">
                                {item.employeeTotal.toLocaleString()}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400 text-center py-4 italic">집계 데이터가 없습니다.</p>
                  )}
                </section>
              </div>
            ) : null}
          </div>
        </div>
      </aside>
    </>
  );
};
