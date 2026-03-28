/**
 * 영수증 증빙 내역 관련 타입 정의
 * DB 스키마 참고: receipt (receipt_id, request_id, image_url, ocr_status, ...)
 */

/** 영수증 처리 상태 */
export type ReceiptStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'FAILED' | 'SUCCESS';

/** 영수증 상태 라벨 맵 */
export const RECEIPT_STATUS_LABEL: Record<ReceiptStatus | 'COMPOSITE', string> = {
  PENDING: '승인 필요',
  APPROVED: '승인완료',
  REJECTED: '반려',
  FAILED: '대기중',
  SUCCESS: '승인완료',
  COMPOSITE: '복합 결제',
};

/** 영수증 상태 라벨 조회 헬퍼 */
export const getReceiptStatusLabel = (status: ReceiptStatus | 'COMPOSITE'): string => {
  return RECEIPT_STATUS_LABEL[status] ?? '대기중';
};

/** 영수증 검토 처리 상태 */
export type ReceiptReviewStatus = Exclude<ReceiptStatus, 'PENDING'>;

export interface ReceiptTransactions {
  transaction_id: number;
  amount: number;
  status: ReceiptStatus;
  approved_at: string;
}

/** 영수증 목록 아이템 (API 응답 매핑) */
export interface ReceiptListItem {
  receipt_id: number;
  transactions: ReceiptTransactions[];
  employee: {
    employee_id: number;
    name: string;
    department: string;
  };
  merchant_name: string;
  amount: number;
  receipt_status: ReceiptStatus | 'COMPOSITE';
  receipt_image_url: string;
  submitted_at: string;
}

/** 영수증 목록 조회 필터 파라미터 */
export interface ReceiptFilters {
  from?: string;
  to?: string;
  employeeId?: number;
  status?: ReceiptStatus;
  page?: number;
  size?: number;
}

/** 영수증 목록 API 응답 */
export interface ReceiptListResponse {
  message: string;
  data: {
    content: ReceiptListItem[];
    page: number;
    size: number;
    total_elements: number;
  };
}

/** 영수증 상세 내역 */
export interface ReceiptDetail {
  receipt_id: number;
  transaction_id: number;
  employee: {
    employee_id: number;
    name: string;
    department: string;
  };
  merchant_name: string;
  amount: number;
  receipt_status: ReceiptStatus;
  receipt_image_url: string;
  ocr_result: {
    merchant: string;
    date: string;
    total: number;
  } | null;
  items: {
    item_name: string;
    quantity: number;
    unit_price: number;
  }[];
  raw_text?: string;
  submitted_at: string;
}

/** 영수증 상세 API 응답 */
export interface ReceiptDetailResponse {
  message: string;
  data: ReceiptDetail;
}

/** 영수증 검토 요청 바디 */
export interface ReceiptReviewRequest {
  status: ReceiptReviewStatus;
  comment?: string;
}

/** 영수증 검토 응답 */
export interface ReceiptReviewResponse {
  message: string;
  data: {
    receipt_id: number;
    status: ReceiptReviewStatus;
    reviewed_by: number;
    reviewed_at: string;
  };
}

/** 영수증 내보내기 파라미터 */
export interface ExportReceiptsParams {
  from?: string | null;
  to?: string | null;
  status?: ReceiptStatus;
  format: 'csv' | 'excel';
}
