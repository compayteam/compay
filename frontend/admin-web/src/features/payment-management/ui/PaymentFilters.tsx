import React from 'react';
import { Input } from '@/shared/ui/input/input';

interface PaymentFiltersProps {
  onFilterChange: (filters: any) => void;
}

/**
 * 결제 내역 조회를 위한 필터 인터페이스
 * @param {PaymentFiltersProps} props - 필터 변경 핸들러
 */
export const PaymentFilters = ({ onFilterChange }: PaymentFiltersProps): JSX.Element => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">조회 필터</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <Input 
            label="시작일" 
            type="date" 
            placeholder="YYYY-MM-DD"
          />
        </div>
        <div>
          <Input 
            label="종료일" 
            type="date" 
            placeholder="YYYY-MM-DD"
          />
        </div>
        <div>
          <Input 
            label="사원 ID" 
            type="number" 
            placeholder="사원 번호 입력"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 mb-1.5 block">
            결제 상태
          </label>
          <select className="flex h-10 w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 transition-all">
            <option value="">전체 상태</option>
            <option value="APPROVED">승인완료</option>
            <option value="PENDING">대기중</option>
            <option value="REJECTED">반려</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-100">
          조회하기
        </button>
      </div>
    </div>
  );
};
