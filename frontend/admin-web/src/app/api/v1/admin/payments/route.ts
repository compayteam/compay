import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';

/**
 * 결제 내역 인터페이스 정의 (DB Schema 기준)
 */
interface PaymentDetail {
  transaction_id: string;
  request_id: string;
  employee_id: string;
  employee_name: string;
  department_id: string;
  department_name: string;
  merchant_id: string;
  merchant_name: string;
  amount: number;
  status: 'APPROVED' | 'PENDING' | 'REJECTED' | 'CANCELLED';
  approved_at: string;
}

/**
 * 결제 목록 응답 인터페이스 정의
 */
interface PaymentListResponse {
  message: string;
  data: {
    content: PaymentDetail[];
    page: number;
    size: number;
    total_elements: number;
  };
}

/**
 * 관리자용 결제 내역 목록 조회 API (AWS RDS 연동)
 * @param {NextRequest} req 요청 객체
 * @returns {Promise<NextResponse>} 결제 내역 목록 응답
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  
  // 쿼리 파라미터 파싱
  const page: number = parseInt(searchParams.get('page') || '0', 10);
  const size: number = parseInt(searchParams.get('size') || '20', 10);
  const employeeId: string | null = searchParams.get('employeeId');
  const status: string | null = searchParams.get('status');
  const from: string | null = searchParams.get('from');
  const to: string | null = searchParams.get('to');

  const offset = page * size;

  try {
    // 1. 기본 쿼리 구성 (테이블 조인)
    let sql = `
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
      FROM transaction t
      JOIN request r ON t.request_id = r.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      JOIN department d ON e.department_id = d.department_id
      JOIN merchant m ON r.merchant_id = m.merchant_id
      WHERE 1=1
    `;

    const queryParams: any[] = [];
    let paramIndex = 1;

    // 2. 동적 필터 적용
    if (employeeId) {
      sql += ` AND e.employee_id = $${paramIndex++}`;
      queryParams.push(employeeId);
    }
    if (status) {
      sql += ` AND t.status = $${paramIndex++}::transaction_status`;
      queryParams.push(status);
    }
    if (from) {
      sql += ` AND t.approved_at >= $${paramIndex++}`;
      queryParams.push(from);
    }
    if (to) {
      sql += ` AND t.approved_at <= $${paramIndex++}`;
      queryParams.push(to);
    }

    // 3. 전체 개수 조회 (페이징용)
    const countSql = `SELECT COUNT(*) FROM (${sql}) as subquery`;
    const countRes = await query<{ count: string }>(countSql, queryParams);
    const totalElements = parseInt(countRes.rows[0].count, 10);

    // 4. 페이징 및 정렬 적용 (승인일시 최신순 + ID 역순으로 결정론적 정렬 보장)
    sql += ` ORDER BY t.approved_at DESC, t.transaction_id DESC LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    queryParams.push(size, offset);

    // 5. 최종 데이터 조회
    const result = await query<PaymentDetail>(sql, queryParams);

    const response: PaymentListResponse = {
      message: '결제 내역 조회에 성공했습니다.',
      data: {
        content: result.rows,
        page: page,
        size: size,
        total_elements: totalElements,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Database query error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
