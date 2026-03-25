export type TrendInterval = 'DAY' | 'WEEK' | 'MONTH';
export type StatMetric = 'AMOUNT' | 'COUNT';

export interface DashboardSummaryFilters {
  from: string;
  to: string;
  departmentId?: string | null;
  employeeId?: string | null;
  status?: string | null;
}

export interface DashboardSummaryResult {
  totalEmployees: number;
  mealExpense: number;
  suspiciousTransactions: number;
  averagePaymentAmount: number;
  todayPaymentAmount: number;
  thisMonthTotal: number;
  approvalRate: number;
  fdsRatio: number;
}

export interface SpendingAnalyticsResult {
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

export interface PaymentTrendFilters {
  from: string;
  to: string;
  interval: TrendInterval;
  metric: StatMetric;
  departmentId?: string | null;
  categoryId?: string | null;
  employeeId?: string | null;
  status?: string | null;
}

export interface CategoryStatsFilters {
  from: string;
  to: string;
  metric: StatMetric;
  top?: number;
  departmentId?: string | null;
}

export interface DepartmentStatsFilters {
  from: string;
  to: string;
  metric: StatMetric;
  top?: number;
}
