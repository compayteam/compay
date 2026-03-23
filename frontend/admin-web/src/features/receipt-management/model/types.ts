/**
 * 영수증 증빙 내역 관련 타입 정의
 * DB 스키마 참고: receipt (receipt_id, request_id, image_url, ocr_status, ...)
 */

/** 영수증 처리 상태 */
export type ReceiptStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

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

/** 영수증 내보내기 파라미터 */
export interface ExportReceiptsParams {
  from?: string | null;
  to?: string | null;
  status?: ReceiptStatus;
  format: 'csv' | 'excel';
}
