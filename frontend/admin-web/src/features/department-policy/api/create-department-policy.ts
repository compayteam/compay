import type { CategoryPolicy } from '../model/types';

export async function createDepartmentPolicy(
  departmentId: string,
  categoryId: string,
  dailyLimit: number,
): Promise<CategoryPolicy> {
  const { apiClient } = await import('@/shared/lib/apiClient');
  const response = await apiClient.post<{ data: CategoryPolicy }>('/api/v1/admin/policies', {
    departmentId,
    categoryId,
    dailyLimit,
  });

  return response.data.data;
}
