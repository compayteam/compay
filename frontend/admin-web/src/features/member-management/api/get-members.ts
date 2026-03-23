import { MemberFilters, MemberListResponse } from '../model/types';

/**
 * 사원 목록을 조회하는 API 함수
 * @param {MemberFilters} filters - 조회 필터 조건
 * @returns {Promise<MemberListResponse>} 사원 목록 응답 데이터
 */
export async function getMembers(filters: MemberFilters = {}): Promise<MemberListResponse> {
  const params = new URLSearchParams();
  if (filters.keyword) params.append('keyword', filters.keyword);
  if (filters.departmentId) params.append('departmentId', filters.departmentId);
  if (filters.status) params.append('status', filters.status);
  if (filters.position) params.append('position', filters.position);
  if (filters.sort) params.append('sort', filters.sort);
  if (filters.page !== undefined) params.append('page', filters.page.toString());
  if (filters.size !== undefined) params.append('size', filters.size.toString());

  const isServer = typeof window === 'undefined';
  const baseUrl: string = isServer ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000') : '';
  
  if (!isServer) {
    // 클라이언트 사이드: Axios 기반 apiClient 사용 (RTR 인터셉터 자동 적용)
    const { apiClient } = await import('@/shared/lib/apiClient');
    const response = await apiClient.get<MemberListResponse>('/api/v1/admin/employees', {
      params
    });
    return response.data;
  }

  // 서버 사이드(SSR): fetch 사용
  const { cookies } = await import('next/headers');
  const cookieStore = await cookies();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Cookie': cookieStore.toString(),
  };

  const response = await fetch(`${baseUrl}/api/v1/admin/employees?${params.toString()}`, {
    method: 'GET',
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error(`사원 목록을 불러오는데 실패했습니다. (Status: ${response.status})`);
  }

  return response.json();
}
