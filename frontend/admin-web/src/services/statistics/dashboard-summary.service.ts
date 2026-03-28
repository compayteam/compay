import { query } from '@/shared/lib/db';
import type { DashboardSummaryFilters, DashboardSummaryResult } from './types';

interface DashboardSummaryRow {
  total_employees: number;
  meal_expense: string | number;
  suspicious_transactions: number;
  average_payment_amount: number;
  approval_rate: number;
  fds_ratio: number;
  today_payment_amount: string | number;
  this_month_total: string | number;
}

export async function getDashboardSummary(
  filters: DashboardSummaryFilters,
): Promise<DashboardSummaryResult> {
  const { from, to, departmentId, employeeId, status } = filters;

  const params: Array<string | null> = [from, to];
  let filteredTransactionWhere = `WHERE t.approved_at >= $1::date AND t.approved_at < $2::date + INTERVAL '1 day'`;
  let employeeWhere = `WHERE 1=1`;
  let todayWhere = `WHERE t.approved_at >= CURRENT_DATE AND t.approved_at < CURRENT_DATE + INTERVAL '1 day' AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')`;
  let thisMonthWhere = `WHERE t.approved_at >= DATE_TRUNC('month', CURRENT_DATE) AND t.approved_at < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month' AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')`;

  if (departmentId) {
    const paramIndex = params.length + 1;
    filteredTransactionWhere += ` AND e.department_id = $${paramIndex}`;
    employeeWhere += ` AND e.department_id = $${paramIndex}`;
    todayWhere += ` AND e.department_id = $${paramIndex}`;
    thisMonthWhere += ` AND e.department_id = $${paramIndex}`;
    params.push(departmentId);
  }

  if (employeeId) {
    const paramIndex = params.length + 1;
    filteredTransactionWhere += ` AND r.employee_id = $${paramIndex}`;
    employeeWhere += ` AND e.employee_id = $${paramIndex}`;
    todayWhere += ` AND r.employee_id = $${paramIndex}`;
    thisMonthWhere += ` AND r.employee_id = $${paramIndex}`;
    params.push(employeeId);
  }

  if (status) {
    const paramIndex = params.length + 1;
    filteredTransactionWhere += ` AND t.status = $${paramIndex}`;
    params.push(status);
  }

  const sql = `
    WITH filtered_transactions AS (
      SELECT
        t.transaction_id,
        t.amount,
        t.status::text AS status,
        t.approved_at,
        r.employee_id,
        r.is_fds_flagged,
        c.name AS category_name
      FROM transaction t
      JOIN request r ON t.request_id = r.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      LEFT JOIN category c ON r.category_id = c.category_id
      ${filteredTransactionWhere}
    ),
    employee_summary AS (
      SELECT COUNT(*)::int AS total_employees
      FROM employee e
      ${employeeWhere}
    ),
    meal_summary AS (
      SELECT COALESCE(SUM(amount), 0)::bigint AS meal_expense
      FROM filtered_transactions
      WHERE status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')
        AND (
          category_name ILIKE '%meal%'
          OR category_name ILIKE '%food%'
          OR category_name ILIKE '%lunch%'
          OR category_name ILIKE '%dinner%'
          OR category_name ILIKE '%식대%'
          OR category_name ILIKE '%식비%'
        )
    ),
    payment_summary AS (
      SELECT
        COALESCE(AVG(amount) FILTER (WHERE status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')), 0)::float8 AS average_payment_amount,
        CASE
          WHEN COUNT(*) = 0 THEN 0
          ELSE (COUNT(*) FILTER (WHERE status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')))::float8 / COUNT(*)
        END AS approval_rate
      FROM filtered_transactions
    ),
    today_summary AS (
      SELECT COALESCE(SUM(t.amount), 0)::bigint AS today_payment_amount
      FROM transaction t
      JOIN request r ON t.request_id = r.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      ${todayWhere}
    ),
    this_month_summary AS (
      SELECT COALESCE(SUM(t.amount), 0)::bigint AS this_month_total
      FROM transaction t
      JOIN request r ON t.request_id = r.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      ${thisMonthWhere}
    ),
    fds_summary AS (
      SELECT
        (SELECT COUNT(*)::int FROM fds_log WHERE created_at >= $1::date AND created_at < $2::date + INTERVAL '1 day') AS suspicious_transactions,
        CASE
          WHEN COUNT(*) = 0 THEN 0
          ELSE (SELECT COUNT(DISTINCT request_id)::float8 FROM fds_log WHERE created_at >= $1::date AND created_at < $2::date + INTERVAL '1 day') / COUNT(*)
        END AS fds_ratio
      FROM filtered_transactions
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

  const result = await query<DashboardSummaryRow>(sql, params);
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
