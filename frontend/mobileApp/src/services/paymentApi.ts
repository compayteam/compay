/**
 * 결제 관련 API 서비스
 *
 * [TODO: JWT 구현 후 수정 필요]
 * - 현재 employeeId를 쿼리 파라미터로 직접 전달합니다.
 * - JWT 구현 후에는 Authorization 헤더(Bearer 토큰)를 사용하고
 *   employeeId 파라미터를 제거해야 합니다.
 */

// 백엔드 서버 기본 URL
// [TODO: 환경변수 또는 config 파일로 분리 권장]
const BASE_URL = 'http://192.168.0.2:8081'; // 백엔드 서버 내부망 IP (Android 에뮬레이터에서 접근 가능)

// ─────────────────────────────────────────────────
// 타입 정의: 백엔드 DTO 매핑
// ─────────────────────────────────────────────────

export type TransactionItem = {
  request_id: number;
  merchant_name: string;
  category_name: string;
  amount: number;
  status: string;
  /** FDS(이상거래탐지) 플래그 여부. true이면 검토 필요 */
  is_fds_flagged: boolean | null;
  corp_transaction_id: number | null;
  personal_transaction_id: number | null;
  approved_at: string; // ISO 8601 형식 (OffsetDateTime)
};

export type PaymentHistoryListResponse = {
  content: TransactionItem[];
  page: number;
  size: number;
  total_elements: number;
  total_pages: number;
};

// ─────────────────────────────────────────────────
// 결제 내역 조회
// GET /api/v2/payments/
// ─────────────────────────────────────────────────

type GetPaymentHistoryParams = {
  /**
   * 직원 ID
   * [TODO: JWT 구현 후 제거] 현재는 쿼리 파라미터로 전달
   * 값이 없으면 기본값 1을 사용합니다.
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
  // [TODO: JWT 구현 후] employeeId 파라미터 제거, Authorization 헤더 추가
  const employeeId = params.employeeId ?? 1; // 없으면 1 디폴트
  const page = params.page ?? 0;
  const size = params.size ?? 20;

  const query = new URLSearchParams({
    employeeId: String(employeeId),
    page: String(page),
    size: String(size),
  });

  if (params.from) {
    query.set('from', params.from);
  }
  if (params.to) {
    query.set('to', params.to);
  }
  if (params.categoryId != null) {
    query.set('categoryId', String(params.categoryId));
  }

  const response = await fetch(`${BASE_URL}/api/v2/payments/?${query.toString()}`);

  if (!response.ok) {
    throw new Error(`결제 내역 조회 실패: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();

  // ApiResponse<PaymentHistoryListResponseDto> 형식에서 data 필드 추출
  return json.data as PaymentHistoryListResponse;
}

// ─────────────────────────────────────────────────
// 결제 내역 상세 조회
// GET /api/v2/payments/{transactionIds}
// ─────────────────────────────────────────────────

export type PaymentDetailResponse = {
  request_id: number;
  merchant: {
    merchant_id: number;
    merchant_name: string;
    mcc_id: number;
  };
  payments: Array<{
    transaction_id: number;
    amount: number;
    currency: string;
    status: string;
    payment_method: string;
    approved_at: string;
    is_personal?: boolean;
  }>;
  employee: {
    employee_id: number;
    name: string;
    department: string;
  };
  receipt: {
    receipt_id: number;
    items: any;
  } | null;
};

export async function getPaymentDetail(
  transactionIds: number[],
  employeeId: number = 1 // [TODO: JWT 구현 후] 현재는 하드코딩
): Promise<PaymentDetailResponse> {
  // [TODO: JWT 기반 인증 적용 시 변경 사항]
  // 1. 파라미터에서 employeeId를 제거하고(백엔드에서도 제거), 토큰을 Authorization 헤더에 실어 보냅니다.
  // 2. Redux Store나 AsyncStorage에서 토큰을 가져오는 방식 예시:
  //    import { store } from '../store';
  //    const token = store.getState().auth.accessToken;
  //    // 또는 const token = await AsyncStorage.getItem('accessToken');
  //
  //    const headers = { Authorization: `Bearer ${token}` };
  //    const response = await fetch(`${BASE_URL}/api/v2/payments/${idsParam}`, { headers });

  const idsParam = transactionIds.join(',');
  const query = new URLSearchParams({
    employeeId: String(employeeId),
  });

  const response = await fetch(`${BASE_URL}/api/v2/payments/${idsParam}?${query.toString()}`);

  if (!response.ok) {
    throw new Error(`결제 상세 내역 조회 실패: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();
  return json.data as PaymentDetailResponse;
}
