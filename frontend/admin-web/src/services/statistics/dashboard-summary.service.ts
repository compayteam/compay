import { query } from '@/shared/lib/db';
import type { DashboardSummaryFilters, DashboardSummaryResult } from './types';

export async function getDashboardSummary(
  filters: DashboardSummaryFilters,
): Promise<DashboardSummaryResult> {
  const { from, to } = filters;

  const sql = `
    WITH employee_summary AS (
      SELECT COUNT(*)::int AS total_employees
      FROM employee
    ),
    meal_summary AS (
      SELECT COALESCE(SUM(t.amount), 0)::bigint AS meal_expense
      FROM transaction t
      JOIN request r ON t.request_id = r.request_id
      JOIN category c ON r.category_id = c.category_id
      WHERE t.approved_at >= $1::date
        AND t.approved_at < $2::date + INTERVAL '1 day'
        AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED')
        AND (
          c.name ILIKE '%\uC2DD\uB300%'
          OR c.name ILIKE '%\uC2DD\uBE44%'
          OR c.name ILIKE '%meal%'
          OR c.name ILIKE '%food%'
        )
    ),
    suspicious_summary AS (
      SELECT COUNT(DISTINCT f.transaction_id)::int AS suspicious_transactions
      FROM fds_log f
      JOIN transaction t ON t.transaction_id = f.transaction_id
      WHERE t.approved_at >= $1::date
        AND t.approved_at < $2::date + INTERVAL '1 day'
    ),
    payment_summary AS (
      SELECT COALESCE(AVG(t.amount), 0)::float8 AS average_payment_amount
      FROM transaction t
      WHERE t.approved_at >= $1::date
        AND t.approved_at < $2::date + INTERVAL '1 day'
        AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED')
    )
    SELECT
      employee_summary.total_employees,
      meal_summary.meal_expense,
      suspicious_summary.suspicious_transactions,
      payment_summary.average_payment_amount
    FROM employee_summary
    CROSS JOIN meal_summary
    CROSS JOIN suspicious_summary
    CROSS JOIN payment_summary
  `;

  const result = await query<{
    total_employees: number;
    meal_expense: string;
    suspicious_transactions: number;
    average_payment_amount: number;
  }>(sql, [from, to]);

  const row = result.rows[0];

  return {
    totalEmployees: Number(row?.total_employees ?? 0),
    mealExpense: Number(row?.meal_expense ?? 0),
    suspiciousTransactions: Number(row?.suspicious_transactions ?? 0),
    averagePaymentAmount: Math.round(Number(row?.average_payment_amount ?? 0)),
  };
}
