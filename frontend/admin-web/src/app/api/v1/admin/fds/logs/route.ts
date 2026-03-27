import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import { FdsLogItem, FdsLogListResponse } from '@/features/fds-log-management/model/types';

interface ColumnExistsRow {
  exists: boolean;
}

interface FdsLogRow {
  fds_log_id: number | string;
  transaction_id: number | string | null;
  employee: {
    employee_id: number | string;
    name: string;
    department: string;
  };
  merchant_name: string | null;
  amount: number | string;
  detection_type: FdsLogItem['detection_type'];
  severity: FdsLogItem['severity'];
  risk_score: number;
  detected_at: string;
}

async function hasTransactionIdColumn(): Promise<boolean> {
  const sql = `
    SELECT EXISTS (
      SELECT 1
      FROM information_schema.columns
      WHERE table_schema = 'public'
        AND table_name = 'fds_log'
        AND column_name = 'transaction_id'
    ) AS exists
  `;

  try {
    const res = await query<ColumnExistsRow>(sql);
    return res.rows[0]?.exists ?? false;
  } catch (err) {
    console.error('Error checking transaction_id column existence:', err);
    return false;
  }
}

/**
 * 기본 SQL 쿼리를 생성합니다.
 * transaction_id 컬럼 존재 여부에 따라 조인 여부를 결정합니다.
 */
function buildBaseSql(includeTransactionJoin: boolean): string {
  if (includeTransactionJoin) {
    return `
      SELECT 
        f.fds_log_id,
        f.transaction_id,
        json_build_object(
          'employee_id', e.employee_id,
          'name', e.name,
          'department', d.name
        ) as employee,
        m.name as merchant_name,
        f.amount,
        f.detection_type::text as detection_type,
        f.severity::text as severity,
        CASE f.severity::text
          WHEN 'LOW' THEN 25
          WHEN 'MEDIUM' THEN 50
          WHEN 'HIGH' THEN 75
          WHEN 'CRITICAL' THEN 95
          ELSE 0
        END::integer AS risk_score,
        f.created_at::text as detected_at
      FROM fds_log f
      LEFT JOIN transaction t ON f.transaction_id = t.transaction_id
      LEFT JOIN request r ON t.request_id = r.request_id
      LEFT JOIN merchant m ON r.merchant_id = m.merchant_id
      JOIN employee e ON f.employee_id = e.employee_id
      JOIN department d ON e.department_id = d.department_id
      WHERE 1=1
    `;
  }

  return `
    SELECT
      f.fds_log_id,
      NULL::bigint AS transaction_id,
      json_build_object(
        'employee_id', e.employee_id,
        'name', e.name,
        'department', d.name
      ) AS employee,
      NULL::text AS merchant_name,
      f.amount,
      f.detection_type::text AS detection_type,
      f.severity::text AS severity,
      CASE f.severity::text
        WHEN 'LOW' THEN 25
        WHEN 'MEDIUM' THEN 50
        WHEN 'HIGH' THEN 75
        WHEN 'CRITICAL' THEN 95
        ELSE 0
      END::integer AS risk_score,
      f.created_at::text AS detected_at
    FROM fds_log f
    JOIN employee e ON f.employee_id = e.employee_id
    JOIN department d ON e.department_id = d.department_id
    WHERE 1=1
  `;
}

/**
 * 관리자용 이상 결제 로그(FDS) 조회 API
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);

  const page = parseInt(searchParams.get('page') || '0', 10);
  const size = parseInt(searchParams.get('size') || '20', 10);
  const employeeId = searchParams.get('employeeId');
  const severity = searchParams.get('severity');
  const detectionType = searchParams.get('detectionType');
  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const offset = page * size;

  try {
    const includeTransactionJoin = await hasTransactionIdColumn();
    let sql = buildBaseSql(includeTransactionJoin);

    const queryParams: Array<number | string> = [];
    let paramIndex = 1;

    if (employeeId) {
      sql += ` AND f.employee_id = $${paramIndex++}`;
      queryParams.push(parseInt(employeeId, 10));
    }

    if (severity) {
      sql += ` AND f.severity::text = $${paramIndex++}`;
      queryParams.push(severity);
    }

    if (detectionType) {
      sql += ` AND f.detection_type::text = $${paramIndex++}`;
      queryParams.push(detectionType);
    }

    if (from) {
      sql += ` AND f.created_at >= $${paramIndex++}::timestamp`;
      queryParams.push(from);
    }

    if (to) {
      sql += ` AND f.created_at <= ($${paramIndex++}::timestamp + interval '1 day' - interval '1 second')`;
      queryParams.push(to);
    }

    const countSql = `SELECT COUNT(*)::int AS count FROM (${sql}) AS subquery`;
    const countRes = await query<{ count: number }>(countSql, queryParams);
    const totalElements = Number(countRes.rows[0]?.count ?? 0);

    sql += ` ORDER BY f.created_at DESC, f.fds_log_id DESC LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    queryParams.push(size, offset);

    // 6. 쿼리 실행
    const result = await query<any>(sql, queryParams);

    // DB에서 bigint로 반환된 값을 프론트엔드 숫자 타입에 맞춰 변환합니다.
    const mappedRows: FdsLogItem[] = result.rows.map((row) => ({
      ...row,
      fds_log_id: Number(row.fds_log_id),
      transaction_id: Number(row.transaction_id),
      employee: {
        ...row.employee,
        employee_id: Number(row.employee.employee_id)
      },
      amount: Number(row.amount)
    }));

    const response: FdsLogListResponse = {
      message: '이상 결제 로그 조회에 성공했습니다.',
      data: {
        content: mappedRows,
        page: page,
        size: size,
        total_elements: totalElements,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('FDS log query database error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
