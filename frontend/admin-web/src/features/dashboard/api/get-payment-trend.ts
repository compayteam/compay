import { apiClient } from '@/shared/lib/apiClient';
import type { TrendInterval, StatMetric, TrendResult } from '../model/types';

export interface GetPaymentTrendParams {
  from: string;
  to: string;
  interval: TrendInterval;
  metric: StatMetric;
  departmentId?: number;
  categoryId?: number;
  employeeId?: number;
  status?: string;
}

/**
 * 결제 추이 통계 조회 (라인 차트용)
 */
export async function getPaymentTrend(params: GetPaymentTrendParams): Promise<TrendResult> {
  const searchParams = new URLSearchParams({
    from: params.from,
    to: params.to,
    interval: params.interval,
    metric: params.metric,
  });
  if (params.departmentId != null) {
    searchParams.set('departmentId', String(params.departmentId));
  }
  if (params.categoryId != null) {
    searchParams.set('categoryId', String(params.categoryId));
  }
  if (params.employeeId != null) {
    searchParams.set('employeeId', String(params.employeeId));
  }
  if (params.status) {
    searchParams.set('status', params.status);
  }

  const res = await apiClient.get<{ message: string; data: TrendResult }>(
    `/api/v1/admin/analytics/payments/trend?${searchParams.toString()}`,
  );
  return res.data.data;
}
