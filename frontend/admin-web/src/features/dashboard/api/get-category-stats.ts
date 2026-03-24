import { apiClient } from '@/shared/lib/apiClient';
import type { StatMetric, CategoryStatResult } from '../model/types';

export interface GetCategoryStatsParams {
  from: string;
  to: string;
  metric: StatMetric;
  top?: number;
  departmentId?: number;
}

/**
 * 카테고리별 결제 통계 조회 (파이/바 차트용)
 */
export async function getCategoryStats(params: GetCategoryStatsParams): Promise<CategoryStatResult> {
  const searchParams = new URLSearchParams({
    from: params.from,
    to: params.to,
    metric: params.metric,
  });
  if (params.top != null) searchParams.set('top', String(params.top));
  if (params.departmentId != null) searchParams.set('departmentId', String(params.departmentId));

  const res = await apiClient.get<{ message: string; data: CategoryStatResult }>(
    `/api/v1/admin/analytics/payments/by-category?${searchParams.toString()}`,
  );
  return res.data.data;
}
