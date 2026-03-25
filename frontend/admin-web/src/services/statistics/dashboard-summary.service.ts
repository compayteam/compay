import { query } from '@/shared/lib/db';
import type { DashboardSummaryFilters, DashboardSummaryResult } from './types';

export async function getDashboardSummary(
  filters: DashboardSummaryFilters,
): Promise<DashboardSummaryResult> {
  const { from, to, departmentId, employeeId, status } = filters;

  const params: any[] = [from, to];
  let transactionFilter = `WHERE approved_at >= $1::date AND approved_at < $2::date + INTERVAL '1 day'`;
  let employeeFilter = `WHERE 1=1`;
  let todayFilter = `WHERE approved_at >= CURRENT_DATE AND approved_at < CURRENT_DATE + INTERVAL '1 day' AND status IN ('APPROVED', 'CONFIRMED', 'SETTLED')`;

  if (departmentId) {
    const pIdx = params.length + 1;
    transactionFilter += ` AND employee_id IN (SELECT employee_id FROM employee WHERE department_id = $${pIdx})`;
    employeeFilter += ` AND department_id = $${pIdx}`;
    todayFilter += ` AND employee_id IN (SELECT employee_id FROM employee WHERE department_id = $${pIdx})`;
    params.push(departmentId);
  }

  if (employeeId) {
    const pIdx = params.length + 1;
    transactionFilter += ` AND employee_id = $${pIdx}`;
    employeeFilter += ` AND employee_id = $${pIdx}`;
    todayFilter += ` AND employee_id = $${pIdx}`;
    params.push(employeeId);
  }

  if (status) {
    const pIdx = params.length + 1;
    transactionFilter += ` AND status = $${pIdx}`;
    params.push(status);
  }

  const sql = `
    WITH filtered_transactions AS (
      SELECT * FROM transaction
      ${transactionFilter}
    ),
    employee_summary AS (
      SELECT COUNT(*)::int AS total_employees
      FROM employee
      ${employeeFilter}
    ),
    meal_summary AS (
      SELECT COALESCE(SUM(t.amount), 0)::bigint AS meal_expense
      FROM filtered_transactions t
      JOIN request r ON t.request_id = r.request_id
      JOIN category c ON r.category_id = c.category_id
      WHERE t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED')
        AND (
          c.name ILIKE '%\uC2DD\uB300%'
          OR c.name ILIKE '%\uC2DD\uBE44%'
          OR c.name ILIKE '%meal%'
          OR c.name ILIKE '%food%'
        )
    ),
    payment_summary AS (
      SELECT 
        COALESCE(AVG(t.amount) FILTER (WHERE t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED')), 0)::float8 AS average_payment_amount,
        CASE WHEN COUNT(*) = 0 THEN 0 ELSE (COUNT(*) FILTER (WHERE t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED')))::float8 / COUNT(*) END AS approval_rate
      FROM filtered_transactions t
    ),
    today_summary AS (
      SELECT COALESCE(SUM(amount), 0)::bigint AS today_payment_amount
      FROM transaction
      ${todayFilter}
    ),
    this_month_summary AS (
      SELECT COALESCE(SUM(amount), 0)::bigint AS this_month_total
      FROM transaction
      WHERE approved_at >= DATE_TRUNC('month', CURRENT_DATE)
        AND approved_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
        AND status IN ('APPROVED', 'CONFIRMED', 'SETTLED')
        ${departmentId ? `AND employee_id IN (SELECT employee_id FROM employee WHERE department_id = $${params.indexOf(departmentId) + 1})` : ''}
        ${employeeId ? `AND employee_id = $${params.indexOf(employeeId) + 1}` : ''}
    ),
    fds_summary AS (
      SELECT 
        COUNT(DISTINCT f.transaction_id)::int AS suspicious_transactions,
        CASE WHEN (SELECT COUNT(*) FROM filtered_transactions) = 0 THEN 0 
        ELSE COUNT(DISTINCT f.transaction_id)::float8 / (SELECT COUNT(*) FROM filtered_transactions) END AS fds_ratio
      FROM fds_log f
      JOIN filtered_transactions t ON t.transaction_id = f.transaction_id
    )
    SELECT
      e.total_employees,
      m.meal_expense,
      f.suspicious_transactions,
      p.average_payment_amount,
      p.approval_rate,
      f.fds_ratio,
      t.today_payment_amount,
      tm.this_month_total
    FROM employee_summary e
    CROSS JOIN meal_summary m
    CROSS JOIN fds_summary f
    CROSS JOIN payment_summary p
    CROSS JOIN today_summary t
    CROSS JOIN this_month_summary tm
  `;

  const result = await query<{
    total_employees: number;
    meal_expense: string;
    suspicious_transactions: number;
    average_payment_amount: number;
    approval_rate: number;
    fds_ratio: number;
    today_payment_amount: string;
    this_month_total: string;
  }>(sql, params);

  const row = result.rows[0];

  return {
    totalEmployees: Number(row?.total_employees ?? 0),
    mealExpense: Number(row?.meal_expense ?? 0),
    suspiciousTransactions: Number(row?.suspicious_transactions ?? 0),
    averagePaymentAmount: Math.round(Number(row?.average_payment_amount ?? 0)),
    approvalRate: Number(row?.approval_rate ?? 0),
    fdsRatio: Number(row?.fds_ratio ?? 0),
    todayPaymentAmount: Number(row?.today_payment_amount ?? 0),
    thisMonthTotal: Number(row?.this_month_total ?? 0),
  };
}
