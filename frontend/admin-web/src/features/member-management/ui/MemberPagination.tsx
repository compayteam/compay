'use client';

import React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Pagination } from '@/shared/ui/pagination/pagination';

interface MemberPaginationProps {
  currentPage: number;
  totalElements: number;
  pageSize: number;
}

/**
 * 사원 목록 전용 페이지네이션 클라이언트 컴포넌트
 * URL 파라미터를 조작하여 페이지를 이동시킵니다.
 */
export const MemberPagination = ({ currentPage, totalElements, pageSize }: MemberPaginationProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());
    
    // 페이지 이동 (스크롤 유지 옵션 사용)
    router.push(`/members?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="mt-auto">
      <Pagination
        currentPage={currentPage}
        totalElements={totalElements}
        pageSize={pageSize}
        onPageChange={handlePageChange}
      />
    </div>
  );
};
