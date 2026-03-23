import { ExportReceiptsParams } from '../model/types';

/**
 * 영수증 증빙 내역을 CSV 또는 Excel 파일로 내보내는 API 함수.
 * 파일 다운로드이므로 클라이언트 사이드 전용 함수입니다.
 * @param {ExportReceiptsParams} params - 내보내기 파라미터 (기간, 상태, 포맷)
 * @returns {Promise<Blob>} 파일 Blob 데이터
 */
export async function exportReceipts(params: ExportReceiptsParams): Promise<Blob> {
  // 클라이언트 사이드 전용: Axios 기반 apiClient 사용
  const { apiClient } = await import('@/shared/lib/apiClient');

  const response = await apiClient.get<Blob>('/api/v1/admin/receipts/export', {
    params,
    // 파일 다운로드이므로 Blob 응답 타입 지정
    responseType: 'blob',
  });

  return response.data;
}
