/**
 * 이상 결제 로그(FDS) 관련 타입 정의
 * DB 스키마 참고: fds_log (fds_log_id, transaction_id, employee_id, detection_type, severity, ...)
 */

/** FDS 심각도 */
export type FdsSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

/**
 * FDS 탐지 유형
 * DB 스키마의 fds_detection_type ENUM 참고
 */
export type FdsDetectionType =
  | 'LOCATION_ANOMALY'
  | 'AMOUNT_ANOMALY'
  | 'VELOCITY_ANOMALY'
  | 'MERCHANT_ANOMALY';

/** FDS 검토 상태 */
export type FdsReviewStatus = 'PENDING' | 'REVIEWED' | 'FALSE_POSITIVE';

/** FDS 로그 아이템 (API 응답 매핑) */
export interface FdsLogItem {
  fds_log_id: number;
  transaction_id: number;
  employee: {
    employee_id: number;
    name: string;
    department: string;
  };
  merchant_name: string;
  amount: number;
  detection_type: FdsDetectionType;
  severity: FdsSeverity;
  risk_score: number;
  detected_at: string;
  review_status: FdsReviewStatus;
}

/** FDS 로그 목록 조회 필터 파라미터 */
export interface FdsLogFilters {
  severity?: FdsSeverity;
  detectionType?: FdsDetectionType;
  from?: string;
  to?: string;
  employeeId?: number;
  reviewStatus?: FdsReviewStatus;
  page?: number;
  size?: number;
}

/** FDS 로그 목록 API 응답 */
export interface FdsLogListResponse {
  message: string;
  data: {
    content: FdsLogItem[];
    page: number;
    size: number;
    total_elements: number;
  };
}
