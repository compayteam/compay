import { PaymentFilters, PaymentListResponse } from '../model/types';

/**
 * 결제 내역 목록을 조회하는 API 함수
 * @param {PaymentFilters} filters - 조회 필터 조건
 * @returns {Promise<PaymentListResponse>} 결제 내역 목록 응답 데이터
 */
export async function getPayments(filters: PaymentFilters = {}): Promise<PaymentListResponse> {
  // Query Parameter 생성
  const params = new URLSearchParams();
  if (filters.from) params.append('from', filters.from);
  if (filters.to) params.append('to', filters.to);
  if (filters.employeeId) params.append('employeeId', filters.employeeId);
  if (filters.departmentId) params.append('departmentId', filters.departmentId);
  if (filters.status) params.append('status', filters.status);
  if (filters.page !== undefined) params.append('page', filters.page.toString());
  if (filters.size !== undefined) params.append('size', filters.size.toString());

  // 서버 사이드 페칭 시 절대 경로 필요 (Next.js 규칙), 클라이언트는 상대 경로 사용
  const isServer = typeof window === 'undefined';
  const baseUrl: string = isServer ? (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000') : '';
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // 서버 사이드(SSR)인 경우, next/headers를 이용해 요청자의 쿠키를 포워딩 (특히 refresh_token)
  if (isServer) {
    const { cookies } = await import('next/headers');
    const cookieStore = await cookies();
    const cookieString = cookieStore.toString();
    if (cookieString) {
      headers['Cookie'] = cookieString;
    }
  }

  const response = await fetch(`${baseUrl}/api/v1/admin/payments?${params.toString()}`, {
    method: 'GET',
    headers,
    // 캐싱 전략은 요구사항에 따라 조절 가능
    cache: 'no-store',
  });

  if (!response.ok) {
    throw new Error('결제 내역을 불러오는데 실패했습니다.');
  }

  return response.json();
}
