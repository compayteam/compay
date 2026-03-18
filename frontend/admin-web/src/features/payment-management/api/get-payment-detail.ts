import { PaymentDetailResponse } from '../model/types';

/**
 * 결제 상세 내역을 조회하는 API 함수
 * @param {string} transactionId - 결제 내역 ID
 * @returns {Promise<PaymentDetailResponse>} 결제 상세 내역 응답 데이터
 */
export async function getPaymentDetail(transactionId: string): Promise<PaymentDetailResponse> {
  // 서버 사이드 페칭 시 절대 경로 필요, 클라이언트는 상대 경로 사용
  // 서버 사이드 페칭 시 절대 경로 필요, 클라이언트는 상대 경로 사용
  const isServer = typeof window === 'undefined';
  const baseUrl: string = isServer ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000') : '';
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  if (isServer) {
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    const cookieString = cookieStore.toString();
    if (cookieString) {
      headers['Cookie'] = cookieString;
    }
  }

  const response = await fetch(`${baseUrl}/api/v1/admin/payments/${transactionId}`, {
    method: 'GET',
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('결제 상세 내역을 불러오는데 실패했습니다.');
  }

  return response.json();
}
