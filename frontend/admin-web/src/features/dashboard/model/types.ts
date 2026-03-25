export type TrendInterval = 'DAY' | 'WEEK' | 'MONTH';
export type StatMetric = 'AMOUNT' | 'COUNT';

export interface DashboardSummary {
  totalEmployees: number;
  mealExpense: number;
  suspiciousTransactions: number;
  averagePaymentAmount: number;
  todayPaymentAmount: number;
  thisMonthTotal: number;
  approvalRate: number;
  fdsRatio: number;
}

export interface SpendingAnalytics {
  withinLimitCount: number;
  exceededLimitCount: number;
  suspiciousTransactions: number;
  totalCount: number;
}

export interface TrendPoint {
  period: string;
  value: number;
  count: number;
}

export interface TrendResult {
  metric: StatMetric;
  interval: TrendInterval;
  items: TrendPoint[];
}

export interface PaymentTrendFilters {
  from: string;
  to: string;
  interval: TrendInterval;
  metric: StatMetric;
  departmentId?: number;
  categoryId?: number;
  employeeId?: number;
  status?: string;
}

export interface CategoryStatItem {
  category_id: number;
  category_name: string;
  value: number;
  count: number;
  share: number;
}

export interface CategoryStatResult {
  metric: StatMetric;
  items: CategoryStatItem[];
  others: { value: number; count: number; share: number };
}

export interface DepartmentStatItem {
  department_id: number;
  department_name: string;
  value: number;
  count: number;
  share: number;
}

export interface DepartmentStatResult {
  metric: StatMetric;
  items: DepartmentStatItem[];
}

export interface FdsSummaryResponse {
  total_alerts: number;
  by_detection_type: {
    type: 'LOCATION_ANOMALY' | 'AMOUNT_ANOMALY' | 'TIME_ANOMALY' | 'PATTERN_ANOMALY';
    count: number;
    share: number;
  }[];
  by_severity: {
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    count: number;
  }[];
  reviewed_rate: number;
}
