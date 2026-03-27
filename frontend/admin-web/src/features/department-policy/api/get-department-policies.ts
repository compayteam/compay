import type { DepartmentPoliciesResponse } from '../model/types';

/**
 * 특정 부서의 카테고리별 한도 목록을 조회합니다.
 */
export async function getDepartmentPolicies(departmentId: string): Promise<DepartmentPoliciesResponse> {
  const isServer = typeof window === 'undefined';

  if (isServer) {
    const { getDepartmentPolicies: svcGet } = await import('@/services/department-policy.service');
    const data = await svcGet(departmentId);
    return { message: '부서별 한도 조회에 성공했습니다.', data };
  }

  const { apiClient } = await import('@/shared/lib/apiClient');
  const response = await apiClient.get<DepartmentPoliciesResponse>(
    `/api/v1/admin/policies/departments/${departmentId}`
  );
  return response.data;
}
