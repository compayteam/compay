import type { CategoryPolicy } from '../model/types';

/**
 * 특정 정책의 일일 한도를 수정합니다.
 * 같은 department_id + category_id를 가진 policy가 하나이므로
 * 이 변경은 해당 부서 전체에 적용됩니다.
 */
export async function updateDepartmentPolicy(
  policyId: string,
  dailyLimit: number
): Promise<CategoryPolicy> {
  const { apiClient } = await import('@/shared/lib/apiClient');
  const response = await apiClient.put<{ data: CategoryPolicy }>(
    `/api/v1/admin/policies/${policyId}`,
    { dailyLimit }
  );
  return response.data.data;
}
