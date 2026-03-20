/**
 * 사원 정보를 수정하는 API 함수
 * @param {string} employeeId - 사원 ID
 * @param {Object} data - 수정할 정보 (departmentId, position, isBlocked)
 * @returns {Promise<{ employeeId: number; updatedAt: string }>} 수정 결과
 */
export async function updateMember(employeeId: string, data: any): Promise<any> {
  const { apiClient } = await import('@/shared/lib/apiClient');
  
  const response = await apiClient.patch(`/api/v1/admin/employees/${employeeId}`, data);
  return response.data;
}
