import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import { ReceiptListItem, ReceiptListResponse } from '@/features/receipt-management/model/types';

/**
 * 관리자용 영수증 내역 목록 조회 API
 * 클라이언트의 404 에러를 해결하기 위해 직접 DB를 조회하여 데이터를 반환합니다.
 * @param {NextRequest} req 요청 객체
 * @returns {Promise<NextResponse>} 영수증 목록 응답
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);

  // 1. 쿼리 파라미터 파싱
  const page: number = parseInt(searchParams.get('page') || '0', 10);
  const size: number = parseInt(searchParams.get('size') || '20', 10);
  const employeeId: string | null = searchParams.get('employeeId');
  const status: string | null = searchParams.get('status');
  const from: string | null = searchParams.get('from');
  const to: string | null = searchParams.get('to');

  const offset = page * size;

  try {
    // 2. 기본 SQL 쿼리 구성 (조인)
    let sql = `
      SELECT 
        rc.receipt_id::integer,
        json_build_object(
          'employee_id', e.employee_id::integer,
          'name', e.name,
          'department', d.name
        ) as employee,
        m.name as merchant_name,
        COALESCE(SUM(t.amount), 0)::integer as amount,
        CASE 
          WHEN count(t.transaction_id) > 1 THEN 'COMPOSITE'
          ELSE MAX(t.status::text)
        END as receipt_status,
        rc.image_url as receipt_image_url,
        rc.created_at::text as submitted_at,
        COALESCE(
          json_agg(
            json_build_object(
              'transaction_id', t.transaction_id::integer,
              'amount', t.amount::integer,
              'status', t.status::text,
              'approved_at', t.approved_at::text
            )
          ) FILTER (WHERE t.transaction_id IS NOT NULL),
          '[]'::json
        ) as transactions
      FROM receipt rc
      JOIN request r ON rc.request_id = r.request_id
      LEFT JOIN transaction t ON r.request_id = t.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      JOIN department d ON e.department_id = d.department_id
      JOIN merchant m ON r.merchant_id = m.merchant_id
      WHERE 1=1
    `;

    const queryParams: any[] = [];
    let paramIndex = 1;

    // 3. 동적 필터 적용 구문 추가
    if (employeeId) {
      sql += ` AND e.employee_id = $${paramIndex++}`;
      queryParams.push(parseInt(employeeId, 10));
    }
    
    // 상태값(status)은 트랜잭션의 상태와 매핑됩니다.
    if (status) {
      sql += ` AND t.status = $${paramIndex++}::transaction_status`;
      queryParams.push(status);
    }
    
    // 날짜 시작 범위
    if (from) {
      sql += ` AND rc.created_at >= $${paramIndex++}::timestamp`;
      queryParams.push(from);
    }
    
    // 날짜 종료 범위 (to_timestamp 등을 사용할 수 있으나, 단순 문자열 비교를 위해 캐스팅)
    if (to) {
      // 'to' 날짜의 마지막 시간인 23:59:59를 포함하도록 처리
      sql += ` AND rc.created_at <= ($${paramIndex++}::timestamp + interval '1 day' - interval '1 second')`;
      queryParams.push(to);
    }

    // 그룹화 적용
    sql += ` GROUP BY rc.receipt_id, e.employee_id, e.name, d.name, m.name, rc.image_url, rc.created_at`;

    // 4. 전체 데이터 수 조회 (페이징용)
    const countSql = `SELECT COUNT(*) FROM (${sql}) as subquery`;
    const countRes = await query<{ count: string }>(countSql, queryParams);
    const totalElements = parseInt(countRes.rows[0].count, 10);

    // 5. 정렬 및 페이징 적용 (최신 제출일 역순 정렬을 기본으로 사용)
    sql += ` ORDER BY rc.created_at DESC, rc.receipt_id DESC LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    queryParams.push(size, offset);

    // 6. 쿼리 실행
    const result = await query<ReceiptListItem>(sql, queryParams);

    // 7. 클라이언트가 기대하는 응답 포맷으로 조합
    const response: ReceiptListResponse = {
      message: '영수증 목록 조회에 성공했습니다.',
      data: {
        content: result.rows,
        page: page,
        size: size,
        total_elements: totalElements,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('영수증 목록 조회 중 Database error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
