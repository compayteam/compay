import { ReceiptFilters, ReceiptListResponse } from '../model/types';

/**
 * 영수증 증빙 내역 목록을 조회하는 API 함수
 * @param {ReceiptFilters} filters - 조회 필터 조건
 * @returns {Promise<ReceiptListResponse>} 영수증 목록 응답 데이터
 */
export async function getReceipts(filters: ReceiptFilters = {}): Promise<ReceiptListResponse> {
  // Query Parameter 생성
  const params = new URLSearchParams();
  if (filters.from) params.append('from', filters.from);
  if (filters.to) params.append('to', filters.to);
  if (filters.employeeId !== undefined) params.append('employeeId', filters.employeeId.toString());
  if (filters.status) params.append('status', filters.status);
  if (filters.page !== undefined) params.append('page', filters.page.toString());
  if (filters.size !== undefined) params.append('size', filters.size.toString());

  // 서버 사이드 페칭 시 절대 경로 필요 (Next.js 규칙), 클라이언트는 상대 경로 사용
  const isServer = typeof window === 'undefined';

  if (!isServer) {
    // 클라이언트 사이드: Axios 기반 apiClient 사용 (RTR 인터셉터 자동 적용)
    const { apiClient } = await import('@/shared/lib/apiClient');
    const response = await apiClient.get<ReceiptListResponse>('/api/v1/admin/receipts', {
      params: filters,
    });
    return response.data;
  }

  // 서버 사이드(SSR): fetch 사용 (쿠키 포워딩 및 Next.js 캐싱 활용)
  const baseUrl: string = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000';
  const { cookies } = await import('next/headers');
  const cookieStore = await cookies();
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    Cookie: cookieStore.toString(),
  };

  const response = await fetch(`${baseUrl}/api/v1/admin/receipts?${params.toString()}`, {
    method: 'GET',
    headers,
    next: { revalidate: 5 },
  });

  if (!response.ok) {
    throw new Error('영수증 목록을 불러오는데 실패했습니다.');
  }

  return response.json();
}
