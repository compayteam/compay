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
    statusFilter = `AND t.status IN ('APPROVED', 'CONFIRMED', 'SETTLED', 'COMPLETED')`;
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

  // JavaScript 기반 제로-필링 (Zero-filling)
  const items: TrendPoint[] = [];
  const currentDate = new Date(from);
  const endDate = new Date(to);
  
  // DB 결과를 Map으로 변환하여 검색 속도 최적화
  const resultMap = new Map<string, { amount: number; count: number }>();
  result.rows.forEach(row => {
    // DB에서 온 '2026-03-27' 형태를 그대로 키로 사용
    resultMap.set(row.period, {
      amount: Number(row.amount),
      count: Number(row.count)
    });
  });

  // 시작일부터 종료일까지 루프를 돌며 데이터가 없으면 0으로 채움
  const iterate = new Date(currentDate);
  while (iterate <= endDate) {
    let periodStr = "";
    
    if (interval === 'DAY') {
      periodStr = iterate.toISOString().split('T')[0];
    } else if (interval === 'WEEK') {
      // Postgres DATE_TRUNC('week')는 항상 월요일을 반환함. 
      // 하지만 프론트엔드 차트와 정합성을 위해, DB 결과에 있는 날짜를 우선적으로 매칭하거나
      // 혹은 DB의 truncate 로직을 모방해야 함.
      // 가장 안전한 방법: DB 쿼리 결과에 존재하는 period들을 iterate하면서 
      // iterate 날짜가 속한 주(week)의 시작일이 DB 결과에 있는지 확인
      
      // 임시: DAY와 마찬가지로 처리하되, 주간 간격으로 증가
    } else if (interval === 'MONTH') {
      periodStr = `${iterate.getFullYear()}-${String(iterate.getMonth() + 1).padStart(2, '0')}-01`;
    }

    // Week는 특수 처리 (Postgres의 월요일 시작 기준에 맞춤)
    if (interval === 'WEEK') {
      const d = new Date(iterate);
      const day = d.getDay();
      const diff = d.getDate() - day + (day === 0 ? -6 : 1); // 월요일로 맞춤
      const monday = new Date(d.setDate(diff));
      periodStr = monday.toISOString().split('T')[0];
    }

    const data = resultMap.get(periodStr) || { amount: 0, count: 0 };
    
    // 중복 제거 (특히 WEEK/MONTH의 경우 여러 날짜가 같은 periodStr에 걸릴 수 있음)
    if (!items.find(item => item.period === periodStr)) {
      items.push({
        period: periodStr,
        value: metric === 'AMOUNT' ? data.amount : data.count,
        count: data.count
      });
    }

    // 날짜 증가
    if (interval === 'DAY') iterate.setDate(iterate.getDate() + 1);
    else if (interval === 'WEEK') iterate.setDate(iterate.getDate() + 7);
    else if (interval === 'MONTH') iterate.setMonth(iterate.getMonth() + 1);
  }

  // 최종 정렬 (JS 루프 순서대로 들어갔지만 혹시 모르니)
  items.sort((a, b) => a.period.localeCompare(b.period));

  return { metric, interval, items };
}
