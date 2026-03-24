import { FdsLogFilters, FdsLogListResponse } from '../model/types';

/**
 * 이상 결제 로그(FDS) 목록을 조회하는 API 함수
 * @param {FdsLogFilters} filters - 조회 필터 조건
 * @returns {Promise<FdsLogListResponse>} FDS 로그 목록 응답 데이터
 */
export async function getFdsLogs(filters: FdsLogFilters = {}): Promise<FdsLogListResponse> {
  // Query Parameter 생성
  const params = new URLSearchParams();
  if (filters.severity) params.append('severity', filters.severity);
  if (filters.detectionType) params.append('detectionType', filters.detectionType);
  if (filters.from) params.append('from', filters.from);
  if (filters.to) params.append('to', filters.to);
  if (filters.employeeId !== undefined) params.append('employeeId', filters.employeeId.toString());
  if (filters.reviewStatus) params.append('reviewStatus', filters.reviewStatus);
  if (filters.page !== undefined) params.append('page', filters.page.toString());
  if (filters.size !== undefined) params.append('size', filters.size.toString());

  // 서버 사이드 페칭 시 절대 경로 필요 (Next.js 규칙), 클라이언트는 상대 경로 사용
  const isServer = typeof window === 'undefined';

  if (!isServer) {
    // 클라이언트 사이드: Axios 기반 apiClient 사용 (RTR 인터셉터 자동 적용)
    const { apiClient } = await import('@/shared/lib/apiClient');
    const response = await apiClient.get<FdsLogListResponse>('/api/v1/admin/fds/logs', {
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

  const response = await fetch(`${baseUrl}/api/v1/admin/fds/logs?${params.toString()}`, {
    method: 'GET',
    headers,
    cache: 'no-store',
  });

  if (!response.ok) {
    let errorDetail = '';
    try {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const body = await response.json();
        if (body?.error) {
          errorDetail = String(body.error);
        } else if (body?.message) {
          errorDetail = String(body.message);
        } else {
          errorDetail = JSON.stringify(body);
        }
      } else {
        errorDetail = await response.text();
      }
    } catch {
      errorDetail = '';
    }

    const statusLabel = `${response.status} ${response.statusText}`.trim();
    const detailSuffix = errorDetail ? ` (${errorDetail})` : '';
    throw new Error(`이상 결제 로그를 불러오는데 실패했습니다: ${statusLabel}${detailSuffix}`);
  }

  return response.json();
}
