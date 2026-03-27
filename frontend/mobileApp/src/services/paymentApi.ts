/**
 * 결제 관련 API 서비스
 * axiosInstance의 baseURL = "ip주소/api/v2"
 *
 * [TODO: JWT 구현 후 수정 필요]
 * - 현재 employeeId를 쿼리 파라미터로 직접 전달합니다.
 * - JWT 구현 후에는 Authorization 헤더(Bearer 토큰)를 사용하고
 *   employeeId 파라미터를 제거해야 합니다.
 */

import axiosInstance from '../api/axiosInstance';

// ─────────────────────────────────────────────────
// 타입 정의: 백엔드 DTO 매핑
// ─────────────────────────────────────────────────

export type TransactionItem = {
  request_id: string;
  merchant_name: string;
  category_name: string;
  amount: string;
  status: string;
  /** FDS(이상거래탐지) 플래그 여부. true이면 검토 필요 */
  is_fds_flagged: boolean | null;
  corp_transaction_id: string | null;
  personal_transaction_id: string | null;
  approved_at: string; // ISO 8601 형식 (OffsetDateTime)
  is_receipt_required: boolean | null;
};

export type PaymentHistoryListResponse = {
  content: TransactionItem[];
  page: string;
  size: string;
  total_elements: string;
  total_pages: string;
};

// ─────────────────────────────────────────────────
// 결제 내역 조회
// GET /api/v2/payments/
// ─────────────────────────────────────────────────

type GetPaymentHistoryParams = {
  /**
   * 직원 ID
   * [TODO: JWT 구현 후 제거] 현재는 쿼리 파라미터로 전달
   */
  employeeId?: number;
  from?: string;   // YYYY-MM-DD 형식
  to?: string;     // YYYY-MM-DD 형식
  categoryId?: number;
  page?: number;
  size?: number;
};

export async function getPaymentHistory(
  params: GetPaymentHistoryParams = {},
): Promise<PaymentHistoryListResponse> {
  const response = await axiosInstance.get<{ data: PaymentHistoryListResponse }>(
    '/payments/',
    {
      params: {
        employeeId: params.employeeId ?? 1, // [TODO: JWT 구현 후 제거]
        page: params.page ?? 0,
        size: params.size ?? 20,
        ...(params.from && { from: params.from }),
        ...(params.to && { to: params.to }),
        ...(params.categoryId != null && { categoryId: params.categoryId }),
      },
    },
  );
  return response.data.data;
}

// ─────────────────────────────────────────────────
// 결제 내역 상세 조회
// GET /api/v2/payments/{transactionIds}
// ─────────────────────────────────────────────────

export type PaymentDetailResponse = {
  request_id: string;
  merchant: {
    merchant_id: string;
    merchant_name: string;
    mcc_id: string;
  };
  payments: Array<{
    transaction_id: string;
    amount: string;
    currency: string;
    status: string;
    payment_method: string;
    approved_at: string;
    is_personal?: boolean;
  }>;
  employee: {
    employee_id: string;
    name: string;
    department: string;
  };
  receipt: {
    receipt_id: string;
    items: any;
  } | null;
};

export async function getPaymentDetail(
  transactionIds: string[],
  employeeId: number = 1, // [TODO: JWT 구현 후 제거]
): Promise<PaymentDetailResponse> {
  const idsParam = transactionIds.join(',');
  const response = await axiosInstance.get<{ data: PaymentDetailResponse }>(
    `/payments/${idsParam}`,
    { params: { employeeId } },
  );
  return response.data.data;
}

// ─────────────────────────────────────────────────
// 추가 인증 대기 결제 조회
// GET /api/v2/payments/pending-auth
// ─────────────────────────────────────────────────

export type PendingAuthResponse = {
  requestId: string;
  merchantName: string;
  amount: number;
} | null;

export async function getPendingAuthPayment(
  employeeId: number = 1, // [TODO: JWT 구현 후 제거]
): Promise<PendingAuthResponse> {
  const response = await axiosInstance.get<{ data: PendingAuthResponse }>(
    '/payments/fds/pending',
    { params: { employeeId } },
  );
  return response.data.data;
}

// ─────────────────────────────────────────────────
// 결제 승인 (FDS 추가 인증 후)
// POST /api/v2/payments/approve
// ─────────────────────────────────────────────────

export async function approvePayment(
  requestId: string,
  employeeId: number = 1, // [TODO: JWT 구현 후 제거]
): Promise<void> {
  await axiosInstance.post(
    `/payments/approve?employeeId=${employeeId}`,
    {
      requestId,
      approvalType: 'FDS',
    },
  );
}

// ─────────────────────────────────────────────────
// 결제 거절 (추가 인증 실패 또는 명시적 취소)
// POST /api/v2/payments/reject
// ─────────────────────────────────────────────────

export async function rejectPayment(
  requestId: string,
  employeeId: number = 1, // [TODO: JWT 구현 후 제거]
): Promise<void> {
  await axiosInstance.post(
    `/payments/reject?employeeId=${employeeId}`,
    {
      requestId,
    },
  );
}
