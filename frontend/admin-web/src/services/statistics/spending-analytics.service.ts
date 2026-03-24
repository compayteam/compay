import { query } from '@/shared/lib/db';
import type { DashboardSummaryFilters, SpendingAnalyticsResult } from './types';

export async function getSpendingAnalytics(
  filters: DashboardSummaryFilters,
): Promise<SpendingAnalyticsResult> {
  const { from, to } = filters;

  const sql = `
    WITH spending_summary AS (
      SELECT
        COUNT(*) FILTER (WHERE daily_used <= daily_limit)::int AS within_limit_count,
        COUNT(*) FILTER (WHERE daily_used > daily_limit)::int AS exceeded_limit_count
      FROM spending_limit
    ),
    suspicious_summary AS (
      SELECT COUNT(DISTINCT f.transaction_id)::int AS suspicious_transactions
      FROM fds_log f
      JOIN transaction t ON t.transaction_id = f.transaction_id
      WHERE t.approved_at >= $1::date
        AND t.approved_at < $2::date + INTERVAL '1 day'
    )
    SELECT
      spending_summary.within_limit_count,
      spending_summary.exceeded_limit_count,
      suspicious_summary.suspicious_transactions
    FROM spending_summary
    CROSS JOIN suspicious_summary
  `;

  const result = await query<{
    within_limit_count: number;
    exceeded_limit_count: number;
    suspicious_transactions: number;
  }>(sql, [from, to]);

  const row = result.rows[0];
  const withinLimitCount = Number(row?.within_limit_count ?? 0);
  const exceededLimitCount = Number(row?.exceeded_limit_count ?? 0);
  const suspiciousTransactions = Number(row?.suspicious_transactions ?? 0);

  return {
    withinLimitCount,
    exceededLimitCount,
    suspiciousTransactions,
    totalCount: withinLimitCount + exceededLimitCount + suspiciousTransactions,
  };
}
