import { query } from '@/shared/lib/db';

export interface PaymentListFilters {
  page?: number;
  size?: number;
  employeeId?: string | null;
  status?: string | null;
  from?: string | null;
  to?: string | null;
}

export interface PaymentListResult {
  content: any[];
  page: number;
  size: number;
  total_elements: number;
}

/**
 * 결제 내역 목록을 조회하는 서비스 함수
 * @param {PaymentListFilters} filters - 조회 필터 조건
 * @returns {Promise<PaymentListResult>} 결제 내역 목록 및 페이징 정보
 */
export async function getPaymentList(filters: PaymentListFilters): Promise<PaymentListResult> {
  const page = filters.page ?? 0;
  const size = filters.size ?? 20;
  const { employeeId, status, from, to } = filters;
  const offset = page * size;

  try {
    // 1. 기본 쿼리 구성 (테이블 조인이 아닌, 각 request_id별 최신 transaction만 추출)
    // transaction 테이블은 insert-only이므로, 동일 request_id에 대해 여러 row가 존재할 수 있습니다.
    let baseSql = `
      FROM (
        SELECT DISTINCT ON (request_id) *
        FROM transaction
        ORDER BY request_id, created_at DESC, transaction_id DESC
      ) t
      JOIN request r ON t.request_id = r.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      JOIN department d ON e.department_id = d.department_id
      JOIN merchant m ON r.merchant_id = m.merchant_id
      WHERE 1=1
    `;

    const queryParams: any[] = [];
    let paramIndex = 1;

    // 2. 동적 필터 적용
    let filterSql = '';
    if (employeeId) {
      filterSql += ` AND e.employee_id = $${paramIndex++}`;
      queryParams.push(employeeId);
    }
    if (status) {
      filterSql += ` AND t.status = $${paramIndex++}::transaction_status`;
      queryParams.push(status);
    }
    if (from) {
      filterSql += ` AND t.approved_at >= $${paramIndex++}`;
      queryParams.push(from);
    }
    if (to) {
      filterSql += ` AND t.approved_at <= $${paramIndex++}`;
      queryParams.push(to);
    }

    // 3. 전체 개수 조회
    const countSql = `SELECT COUNT(*) ${baseSql} ${filterSql}`;
    const countRes = await query<{ count: string }>(countSql, queryParams);
    const totalElements = parseInt(countRes.rows[0].count, 10);

    // 4. 데이터 조회
    let selectSql = `
      SELECT 
        t.transaction_id::text,
        t.request_id::text,
        e.employee_id::text,
        e.name as employee_name,
        d.department_id::text,
        d.name as department_name,
        m.merchant_id::text,
        m.name as merchant_name,
        t.amount,
        t.status::text as status,
        t.approved_at
    `;
    
    let sql = `${selectSql} ${baseSql} ${filterSql}`;
    sql += ` ORDER BY t.approved_at DESC, t.transaction_id DESC LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    queryParams.push(size, offset);

    const result = await query(sql, queryParams);

    return {
      content: result.rows,
      page,
      size,
      total_elements: totalElements,
    };
  } catch (error) {
    console.error('Payment service layer query error:', error);
    throw error;
  }
}
