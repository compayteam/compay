import { PaymentDetailResponse } from '../model/types';

/**
 * 결제 상세 내역을 조회하는 API 함수
 * @param {number} transactionId - 결제 내역 ID
 * @returns {Promise<PaymentDetailResponse>} 결제 상세 내역 응답 데이터
 */
export async function getPaymentDetail(transactionId: number): Promise<PaymentDetailResponse> {
  // 서버 사이드 페칭 시 절대 경로 필요
  const baseUrl: string = process.env.NEXT_PUBLIC_API_URL || 
                       (typeof window === 'undefined' ? 'http://localhost:3000' : '');
  
  const response = await fetch(`${baseUrl}/api/v1/admin/payments/${transactionId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('결제 상세 내역을 불러오는데 실패했습니다.');
  }

  return response.json();
}
