import { query } from '@/shared/lib/db';
import type { PaymentTrendFilters, TrendResult, TrendPoint, TrendInterval } from './types';

export async function getPaymentTrend(filters: PaymentTrendFilters): Promise<TrendResult> {
  const { from, to, interval, metric, departmentId, categoryId, employeeId, status } = filters;

  const truncMap: Record<TrendInterval, string> = {
    DAY: 'day',
    WEEK: 'week',
    MONTH: 'month',
  };
  const truncUnit = truncMap[interval];

  const params: Array<string | number> = [from, to];
  let paramIndex = 3;

  let departmentFilter = '';
  if (departmentId) {
    departmentFilter = `AND e.department_id = $${paramIndex++}`;
    params.push(departmentId);
  }

  let categoryFilter = '';
  if (categoryId) {
    categoryFilter = `AND r.category_id = $${paramIndex++}`;
    params.push(categoryId);
  }

  let employeeFilter = '';
  if (employeeId) {
    employeeFilter = `AND r.employee_id = $${paramIndex++}`;
    params.push(employeeId);
  }

  let statusFilter = '';
  if (status) {
    statusFilter = `AND t.status = $${paramIndex++}::transaction_status`;
    params.push(status);
  } else {
    statusFilter = `AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED')`;
  }

  const sql = `
    SELECT
      DATE_TRUNC('${truncUnit}', t.approved_at)::date::text AS period,
      SUM(t.amount)::bigint AS amount,
      COUNT(*)::int AS count
    FROM transaction t
    JOIN request r ON t.request_id = r.request_id
    JOIN employee e ON r.employee_id = e.employee_id
    WHERE t.approved_at >= $1::date
      AND t.approved_at < $2::date + INTERVAL '1 day'
      ${statusFilter}
      ${departmentFilter}
      ${categoryFilter}
      ${employeeFilter}
    GROUP BY DATE_TRUNC('${truncUnit}', t.approved_at)
    ORDER BY period ASC
  `;

  const result = await query<{ period: string; amount: string; count: string }>(sql, params);

  const items: TrendPoint[] = result.rows.map((row) => ({
    period: row.period,
    value: metric === 'AMOUNT' ? Number(row.amount) : Number(row.count),
    count: Number(row.count),
  }));

  return { metric, interval, items };
}
