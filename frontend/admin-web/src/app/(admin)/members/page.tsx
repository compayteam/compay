import React from 'react';
import { getMembers } from '@/features/member-management/api/get-members';
import { MemberTable } from '@/features/member-management/ui/MemberTable';
import { MemberFilters } from '@/features/member-management/ui/MemberFilters';
import { MemberPagination } from '@/features/member-management/ui/MemberPagination';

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

      <div className="bg-white rounded-4xl border border-gray-100 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col min-h-[600px]">
        {/* 테이블 헤더 섹션 */}
        <div className="p-10 border-b border-gray-50 flex items-center justify-between bg-gray-50/10">
          <div className="flex items-center gap-5">
             <div className="w-14 h-14 bg-linear-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-100 font-bold transition-transform hover:rotate-3">
               <span className="text-3xl">📇</span>
             </div>
             <div>
                <h3 className="font-black text-gray-900 text-xl tracking-tight">전체 소속 사원</h3>
                <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.3em] flex items-center gap-1.5 mt-1">
                  <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse shadow-sm shadow-green-200"></span>
                  Active Synchronization
                </p>
             </div>
          </div>
          
          <div className="flex items-center gap-4 px-6 py-3.5 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all hover:border-blue-100">
            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Employee Registry Count</span>
            <div className="w-px h-5 bg-gray-100 mx-1"></div>
            <span className="text-3xl font-black text-gray-900 tabular-nums">{data.total_elements}</span>
          </div>
        </div>
        
        {/* 사원 목록 테이블 영역 */}
        <div className="flex-1">
          <MemberTable members={members} />
        </div>
        
        {/* 하단 페이지네이션 섹션 */}
        <MemberPagination 
          currentPage={page}
          totalElements={data.total_elements}
          pageSize={size}
        />
      </div>
      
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
