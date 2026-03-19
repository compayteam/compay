import { MemberStatus } from '../model/types';

/**
 * 사원의 상태(활성/비활성)를 업데이트하는 API 함수
 * @param {string} employeeId - 사원 ID
 * @param {MemberStatus} status - 변경할 상태
 * @returns {Promise<void>}
 */
export async function updateMemberStatus(employeeId: string, status: MemberStatus): Promise<void> {
  const { apiClient } = await import('@/shared/lib/apiClient');
  
  // PATCH 요청으로 상태 업데이트
  await apiClient.patch(`/api/v1/admin/employees/${employeeId}/status`, {
    status
  });
}
