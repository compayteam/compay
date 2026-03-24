/**
 * 사원의 결제 차단을 요청하는 API 함수
 * @param {string} employeeId - 사원 ID
 * @returns {Promise<void>}
 */
export async function blockMemberPayment(employeeId: string): Promise<void> {
  const { apiClient } = await import('@/shared/lib/apiClient');

  await apiClient.patch(`/api/v1/admin/employees/${employeeId}/block`);
}
