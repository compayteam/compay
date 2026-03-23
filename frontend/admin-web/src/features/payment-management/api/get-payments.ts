import { PaymentFilters, PaymentListResponse } from '../model/types';

/**
 * 결제 내역 목록을 조회하는 API 함수
 * @param {PaymentFilters} filters - 조회 필터 조건
 * @returns {Promise<PaymentListResponse>} 결제 내역 목록 응답 데이터
 */
export async function getPayments(filters: PaymentFilters = {}): Promise<PaymentListResponse> {
  const isServer = typeof window === 'undefined';
  
  if (isServer) {
    // 서버 사이드(SSR/RSC): fetch를 쓰지 않고 DB 조회 함수(Service Layer)를 다이렉트로 호출!
    const { getPaymentList } = await import('@/services/payment.service');
    const data = await getPaymentList(filters);
    
    return {
      message: '결제 내역 조회에 성공했습니다. (Service Layer)',
      data: data as PaymentListResponse['data']
    };
  }

  // 클라이언트 사이드: Axios 기반 apiClient 사용 (RTR 인터셉터 자동 적용)
  const params = new URLSearchParams();
  if (filters.from) params.append('from', filters.from);
  if (filters.to) params.append('to', filters.to);
  if (filters.employeeId) params.append('employeeId', filters.employeeId);
  if (filters.departmentId) params.append('departmentId', filters.departmentId);
  if (filters.status) params.append('status', filters.status);
  if (filters.page !== undefined) params.append('page', filters.page.toString());
  if (filters.size !== undefined) params.append('size', filters.size.toString());

  const { apiClient } = await import('@/shared/lib/apiClient');
  const response = await apiClient.get<PaymentListResponse>('/api/v1/admin/payments', {
    params
  });
  return response.data;
}
