import { Employee } from '../model/types';

/**
 * 사원 계정을 생성하는 API 함수
 * @param {Omit<Employee, 'employee_id' | 'is_first_login' | 'status' | 'created_at' | 'updated_at'> & { password: string }} data - 생성할 사원 정보
 * @returns {Promise<{ employeeId: number; loginId: string; isFirstLogin: boolean; createdAt: string }>} 생성 결과
 */
export async function createMember(data: any): Promise<any> {
  const { apiClient } = await import('@/shared/lib/apiClient');
  
  const response = await apiClient.post('/api/v1/admin/employees', data);
  return response.data;
}
