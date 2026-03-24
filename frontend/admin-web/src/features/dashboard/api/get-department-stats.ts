import { apiClient } from '@/shared/lib/apiClient';
import type { StatMetric, DepartmentStatResult } from '../model/types';

export interface GetDepartmentStatsParams {
  from: string;
  to: string;
  metric: StatMetric;
  top?: number;
}

/**
 * 부서별 결제 통계 조회 (바 차트용)
 */
export async function getDepartmentStats(
  params: GetDepartmentStatsParams,
): Promise<DepartmentStatResult> {
  const searchParams = new URLSearchParams({
    from: params.from,
    to: params.to,
    metric: params.metric,
  });
  if (params.top != null) searchParams.set('top', String(params.top));

  const res = await apiClient.get<{ message: string; data: DepartmentStatResult }>(
    `/api/v1/admin/analytics/payments/by-department?${searchParams.toString()}`,
  );
  return res.data.data;
}
