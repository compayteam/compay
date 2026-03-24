import { ReceiptDetailResponse } from '../model/types';

/**
 * 영수증 증빙 상세 내역을 조회하는 API 함수
 * @param {number | string} receiptId - 영수증 ID
 * @returns {Promise<ReceiptDetailResponse>} 영수증 상세 응답 데이터
 */
export async function getReceiptDetail(receiptId: number | string): Promise<ReceiptDetailResponse> {
  const isServer = typeof window === 'undefined';

  if (!isServer) {
    const { apiClient } = await import('@/shared/lib/apiClient');
    const response = await apiClient.get<ReceiptDetailResponse>(
      `/api/v1/admin/receipts/${receiptId}`
    );
    return response.data;
  }

  // 서버 사이드(SSR): 현재 요청 호스트 기준으로 내부 API 호출
  const { cookies, headers: nextHeaders } = await import('next/headers');
  const cookieStore = await cookies();
  const requestHeaders = await nextHeaders();
  const host = requestHeaders.get('host');
  const protocol = requestHeaders.get('x-forwarded-proto') ?? 'http';
  const baseUrl: string = host
    ? `${protocol}://${host}`
    : process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Cookie: cookieStore.toString(),
  };

  const response = await fetch(`${baseUrl}/api/v1/admin/receipts/${receiptId}`, {
    method: 'GET',
    headers,
    next: { revalidate: 5 },
  });

  if (!response.ok) {
    throw new Error(`영수증 상세 정보를 불러오는데 실패했습니다. (status: ${response.status})`);
  }

  return response.json();
}
