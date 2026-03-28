'use client';

import React, { useState } from 'react';

/**
 * 날짜별 수동 다운로드 섹션 컴포넌트
 */
export const ManualDownload = () => {
  const [date, setDate] = useState('');
  const [loading, setLoading] = useState(false);

  const handleManualDownload = async () => {
    if (!date) {
      alert('다운로드할 날짜를 선택해주세요.');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(`/api/v1/admin/settlements/download-by-date?date=${date}`);
      const data = await response.json();

      if (data.downloadUrl) {
        window.open(data.downloadUrl, '_blank');
      } else {
        alert(data.message || '해당 날짜의 파일을 찾을 수 없습니다. (버킷에 파일이 있는지 확인해주세요)');
      }
    } catch (error) {
      console.error('Manual download error:', error);
      alert('다운로드 링크 생성 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8 animate-in slide-in-from-right-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-1 flex items-center gap-2">
            날짜별 수동 다운로드
          </h3>
          <p className="text-sm text-gray-500">
            실행 이력에 기록이 없더라도, 특정 날짜의 ERP 파일을 S3에서 직접 조회하여 다운로드할 수 있습니다.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
          />
          <button
            onClick={handleManualDownload}
            disabled={loading}
            className={`px-6 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold shadow-sm hover:bg-blue-700 active:transform active:scale-95 transition-all flex items-center gap-2 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : null}
            파일 조회 및 다운로드
          </button>
        </div>
      </div>
    </div>
  );
};
