import { MemberFilters, MemberListResponse } from '../model/types';

/**
 * 사원 목록을 조회하는 API 함수
 * @param {MemberFilters} filters - 조회 필터 조건
 * @returns {Promise<MemberListResponse>} 사원 목록 응답 데이터
 */
export async function getMembers(filters: MemberFilters = {}): Promise<MemberListResponse> {
  const isServer = typeof window === 'undefined';
  
  if (isServer) {
    // 서버 사이드(SSR/RSC): fetch를 쓰지 않고 DB 조회 함수(Service Layer)를 다이렉트로 호출!
    const { getEmployeeList } = await import('@/services/employee.service');
    const data = await getEmployeeList(filters);
    
    return {
      message: '사원 목록 조회에 성공했습니다. (Service Layer)',
      data: data as MemberListResponse['data']
    };
  }

  // 클라이언트 사이드: Axios 기반 apiClient 사용 (RTR 인터셉터 자동 적용)
  const params = new URLSearchParams();
  if (filters.keyword) params.append('keyword', filters.keyword);
  if (filters.departmentId) params.append('departmentId', filters.departmentId);
  if (filters.status) params.append('status', filters.status);
  if (filters.position) params.append('position', filters.position);
  if (filters.sort) params.append('sort', filters.sort);
  if (filters.page !== undefined) params.append('page', filters.page.toString());
  if (filters.size !== undefined) params.append('size', filters.size.toString());

  const { apiClient } = await import('@/shared/lib/apiClient');
  const response = await apiClient.get<MemberListResponse>('/api/v1/admin/employees', {
    params
  });
  return response.data;
}
