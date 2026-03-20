/**
 * 사원 대량 등록(CSV)을 수행하는 API 함수
 * @param {File} file CSV 파일 객체
 * @returns {Promise<any>} 처리 결과 (created_count, failed_count, failed_rows)
 */
export async function uploadMembers(file: File): Promise<any> {
  const { apiClient } = await import('@/shared/lib/apiClient');
  
  const formData = new FormData();
  formData.append('file', file);
  
  // multipart/form-data 전송 (apiClient가 FormData를 감지하여 알맞은 헤더 설정 가능성 높음)
  const response = await apiClient.post('/api/v1/admin/employees/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });

  return response.data;
}
