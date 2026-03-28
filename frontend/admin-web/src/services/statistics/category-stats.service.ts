import { query } from '@/shared/lib/db';
import type { CategoryStatsFilters, CategoryStatResult, CategoryStatItem } from './types';

export async function getCategoryStats(filters: CategoryStatsFilters): Promise<CategoryStatResult> {
  const { from, to, metric, top = 10, departmentId } = filters;

  const params: Array<string | number> = [from, to];
  let paramIndex = 3;

  let departmentFilter = '';
  if (departmentId) {
    departmentFilter = `AND e.department_id = $${paramIndex++}`;
    params.push(departmentId);
  }

  const totalSql = `
    SELECT COALESCE(SUM(t.amount), 0)::bigint AS total_amount, COUNT(*)::int AS total_count
    FROM transaction t
    JOIN request r ON t.request_id = r.request_id
    JOIN employee e ON r.employee_id = e.employee_id
    WHERE t.approved_at >= $1::date
      AND t.approved_at < $2::date + INTERVAL '1 day'
      AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')
      ${departmentFilter}
  `;
  const totalRes = await query<{ total_amount: string; total_count: string }>(totalSql, params);
  const totalAmount = Number(totalRes.rows[0]?.total_amount ?? 0);
  const totalCount = Number(totalRes.rows[0]?.total_count ?? 0);
  const totalForShare = metric === 'AMOUNT' ? totalAmount : totalCount;

  const catSql = `
    SELECT
      c.category_id::int,
      c.name AS category_name,
      COALESCE(SUM(t.amount), 0)::bigint AS amount,
      COUNT(*)::int AS count
    FROM transaction t
    JOIN request r ON t.request_id = r.request_id
    JOIN employee e ON r.employee_id = e.employee_id
    JOIN category c ON r.category_id = c.category_id
    WHERE t.approved_at >= $1::date
      AND t.approved_at < $2::date + INTERVAL '1 day'
      AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')
      ${departmentFilter}
    GROUP BY c.category_id, c.name
    ORDER BY ${metric === 'AMOUNT' ? 'amount' : 'count'} DESC
  `;
  const catRes = await query<{
    category_id: number;
    category_name: string;
    amount: string;
    count: string;
  }>(catSql, params);

  const allRows = catRes.rows.map((row) => ({
    category_id: Number(row.category_id),
    category_name: row.category_name,
    amount: Number(row.amount),
    count: Number(row.count),
  }));

  const topRows = allRows.slice(0, top);
  const otherRows = allRows.slice(top);

  const toShare = (value: number) =>
    totalForShare > 0 ? Math.round((value / totalForShare) * 1000) / 1000 : 0;

  const items: CategoryStatItem[] = topRows.map((row) => ({
    category_id: row.category_id,
    category_name: row.category_name,
    value: metric === 'AMOUNT' ? row.amount : row.count,
    count: row.count,
    share: toShare(metric === 'AMOUNT' ? row.amount : row.count),
  }));

  const othersAmount = otherRows.reduce((sum, row) => sum + row.amount, 0);
  const othersCount = otherRows.reduce((sum, row) => sum + row.count, 0);
  const othersValue = metric === 'AMOUNT' ? othersAmount : othersCount;

  return {
    metric,
    items,
    others: {
      value: othersValue,
      count: othersCount,
      share: toShare(othersValue),
    },
  };
}
