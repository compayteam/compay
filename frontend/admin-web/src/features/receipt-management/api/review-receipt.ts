import { ReceiptReviewRequest, ReceiptReviewResponse } from '../model/types';

/**
 * 영수증 승인/반려를 처리하는 API 함수
 * @param {number | string} receiptId - 영수증 ID
 * @param {ReceiptReviewRequest} payload - 승인/반려 요청 바디
 * @returns {Promise<ReceiptReviewResponse>} 영수증 검토 응답 데이터
 */
export async function reviewReceipt(
  receiptId: number | string,
  payload: ReceiptReviewRequest
): Promise<ReceiptReviewResponse> {
  const { apiClient } = await import('@/shared/lib/apiClient');
  const response = await apiClient.patch<ReceiptReviewResponse>(
    `/api/v1/admin/receipts/${receiptId}/review`,
    payload
  );
  return response.data;
}
