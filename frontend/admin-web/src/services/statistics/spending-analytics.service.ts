import { query } from '@/shared/lib/db';
import type { DashboardSummaryFilters, SpendingAnalyticsResult } from './types';

export async function getSpendingAnalytics(
  filters: DashboardSummaryFilters,
): Promise<SpendingAnalyticsResult> {
  const { from, to } = filters;

  const sql = `
    WITH transaction_base AS (
      SELECT 
        t.transaction_id,
        t.is_personal,
        r.is_fds_flagged
      FROM transaction t
      JOIN request r ON t.request_id = r.request_id
      WHERE t.approved_at >= $1::date
        AND t.approved_at < $2::date + INTERVAL '1 day'
        AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')
    )
    SELECT
      COUNT(*) FILTER (WHERE is_fds_flagged = false AND is_personal = false)::int AS within_limit_count,
      COUNT(*) FILTER (WHERE is_fds_flagged = false AND is_personal = true)::int AS exceeded_limit_count,
      (SELECT COUNT(*)::int FROM fds_log WHERE created_at >= $1::date AND created_at < $2::date + INTERVAL '1 day') AS suspicious_transactions
    FROM transaction_base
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
