import React from 'react';
import { getMembers } from '@/features/member-management/api/get-members';
import { MemberFilters } from '@/features/member-management/ui/MemberFilters';
import { MemberPagination } from '@/features/member-management/ui/MemberPagination';
import { MemberDashboard } from '@/features/member-management/ui/MemberDashboard';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

/**
 * 사원 관리 페이지 (Admin 전역)
 * 통합 검색, 필터링, 정렬, 페이지네이션이 적용된 고도화된 인터페이스를 제공합니다.
 */
export default async function MembersPage({ searchParams }: PageProps): Promise<React.ReactNode> {
  const params = await searchParams;
  
  // 쿼리 파라미터 파싱
  const page = typeof params.page === 'string' ? parseInt(params.page, 10) : 0;
  const size = typeof params.size === 'string' ? parseInt(params.size, 10) : 20;
  const keyword = typeof params.keyword === 'string' ? params.keyword : undefined;
  const departmentId = typeof params.departmentId === 'string' ? params.departmentId : undefined;
  const status = typeof params.status === 'string' ? params.status as any : undefined;
  const position = typeof params.position === 'string' ? params.position : undefined;
  const sort = typeof params.sort === 'string' ? params.sort : undefined;

  // 데이터 페칭 (서버 사이드)
  const { data } = await getMembers({ 
    page, 
    size, 
    keyword,
    departmentId,
    status,
    position,
    sort
  });
  
  const members = data.content;

  return (
    <div className="max-w-[1240px] mx-auto pb-20">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter">임직원 인사 관리</h1>
        <p className="text-gray-500 font-medium mt-2">기업 내 모든 계정의 활성 상태와 인사 데이터를 통합 모니터링하고 제어합니다.</p>
      </div>

      {/* 고도화된 검색 필터 영역 */}
      <MemberFilters />

      {/* 인터랙티브 대시보드 영역 (테이블, 등록, 수정 포함) */}
      <MemberDashboard 
        initialMembers={members} 
        totalElements={data.total_elements} 
      />
      
      {/* 하단 페이지네이션 섹션 */}
      <MemberPagination 
        currentPage={page}
        totalElements={data.total_elements}
        pageSize={size}
      />
      
      {/* 푸터 안내 문구 */}
      <div className="mt-8 text-center px-6 py-4 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
          <p className="text-xs text-gray-400 font-bold flex items-center justify-center gap-2">
            <span className="text-blue-500">🛡️</span> 
            본 데이터는 인사 보안 규정에 따라 관리됩니다. 모든 개인정보는 암호화되어 보호받고 있습니다.
          </p>
      </div>
    </div>
  );
}
