'use client';

import React, { useTransition } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Pagination } from '@/shared/ui/pagination/pagination';

interface PaginationClientProps {
  currentPage: number;
  totalElements: number;
  pageSize: number;
}

/**
 * 영수증 목록 페이지의 페이지네이션 연동 클라이언트 컴포넌트.
 * 페이지 변경 시 /receipts 경로의 URL 파라미터를 업데이트합니다.
 */
export const PaginationClient = ({
  currentPage,
  totalElements,
  pageSize,
}: PaginationClientProps): React.ReactNode => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const handlePageChange = (page: number): void => {
    startTransition(() => {
      const params = new URLSearchParams(searchParams.toString());
      params.set('page', page.toString());
      router.push(`/receipts?${params.toString()}`);
    });
  };

  return (
    <Pagination
      currentPage={currentPage}
      totalElements={totalElements}
      pageSize={pageSize}
      onPageChange={handlePageChange}
      isPending={isPending}
    />
  );
};
