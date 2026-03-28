import { query } from '@/shared/lib/db';
import type { DepartmentStatsFilters, DepartmentStatResult, DepartmentStatItem } from './types';

export async function getDepartmentStats(
  filters: DepartmentStatsFilters,
): Promise<DepartmentStatResult> {
  const { from, to, metric, top = 10 } = filters;

  const totalSql = `
    SELECT COALESCE(SUM(t.amount), 0)::bigint AS total_amount, COUNT(*)::int AS total_count
    FROM transaction t
    JOIN request r ON t.request_id = r.request_id
    WHERE t.approved_at >= $1::date
      AND t.approved_at < $2::date + INTERVAL '1 day'
      AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')
  `;
  const totalRes = await query<{ total_amount: string; total_count: string }>(totalSql, [from, to]);
  const totalAmount = Number(totalRes.rows[0]?.total_amount ?? 0);
  const totalCount = Number(totalRes.rows[0]?.total_count ?? 0);
  const totalForShare = metric === 'AMOUNT' ? totalAmount : totalCount;

  const deptSql = `
    SELECT
      d.department_id::int,
      d.name AS department_name,
      COALESCE(SUM(t.amount), 0)::bigint AS amount,
      COUNT(*)::int AS count
    FROM transaction t
    JOIN request r ON t.request_id = r.request_id
    JOIN employee e ON r.employee_id = e.employee_id
    JOIN department d ON e.department_id = d.department_id
    WHERE t.approved_at >= $1::date
      AND t.approved_at < $2::date + INTERVAL '1 day'
      AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')
    GROUP BY d.department_id, d.name
    ORDER BY ${metric === 'AMOUNT' ? 'amount' : 'count'} DESC
    LIMIT $3
  `;

  const deptRes = await query<{
    department_id: number;
    department_name: string;
    amount: string;
    count: string;
  }>(deptSql, [from, to, top]);

  const toShare = (value: number) =>
    totalForShare > 0 ? Math.round((value / totalForShare) * 1000) / 1000 : 0;

  const items: DepartmentStatItem[] = deptRes.rows.map((row) => {
    const value = metric === 'AMOUNT' ? Number(row.amount) : Number(row.count);

    return {
      department_id: Number(row.department_id),
      department_name: row.department_name,
      value,
      count: Number(row.count),
      share: toShare(value),
    };
  });

  return { metric, items };
}
