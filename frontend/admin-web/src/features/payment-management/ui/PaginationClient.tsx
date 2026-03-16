
/**
 * 이 지시어가 없으면 Next.js는 기본적으로 모든 컴포넌트를 서버 컴포넌트(Server Component)로 처리하려고 시도
 * 서버 컴포넌트는 서버에서만 실행되므로 위와 같은 브라우저 전용 기능(Hooks, Event Listeners)을 사용할 수 없음
 * 따라서 인터랙티브한 UI 요소(버튼 클릭, 입력 폼 등)가 포함된 컴포넌트 상단에는 반드시 이 선언이 들어가야 함
 */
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
 * 페이지네이션 연동을 담당하는 클라이언트 컴포넌트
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

      // scroll: true (기본값)로 변경하여 페이지 전환 시 상단으로 이동
      router.push(`/payments?${params.toString()}`);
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
