import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';

/**
 * 관리자용 사원 목록 조회 API
 * @param {NextRequest} req 요청 객체
 * @returns {Promise<NextResponse>} 사원 목록 응답
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  
  // 쿼리 파라미터 파싱
  const page: number = parseInt(searchParams.get('page') || '0', 10);
  const size: number = parseInt(searchParams.get('size') || '20', 10);
  const keyword: string | null = searchParams.get('keyword');
  const departmentId: string | null = searchParams.get('departmentId');
  const status: string | null = searchParams.get('status');
  const position: string | null = searchParams.get('position');
  const sort: string | null = searchParams.get('sort');

  const offset = page * size;

  try {
    // 1. 기본 쿼리 구성
    let sql = `
      SELECT 
        e.employee_id::text,
        e.company_id::text,
        e.department_id::text,
        d.name as department_name,
        e.login_id,
        e.name,
        e.email,
        e.position,
        e.is_first_login,
        e.is_blocked,
        e.status::text as status,
        e.created_at,
        e.updated_at
      FROM employee e
      LEFT JOIN department d ON e.department_id = d.department_id
      WHERE 1=1
    `;

    const queryParams: any[] = [];
    let paramIndex = 1;

    // 2. 동적 필터 적용
    if (keyword) {
      sql += ` AND (e.name ILIKE $${paramIndex} OR e.login_id ILIKE $${paramIndex} OR e.email ILIKE $${paramIndex})`;
      queryParams.push(`%${keyword}%`);
      paramIndex++;
    }
    if (departmentId) {
      sql += ` AND e.department_id = $${paramIndex++}`;
      queryParams.push(departmentId);
    }
    if (status) {
      sql += ` AND e.status = $${paramIndex++}::employee_status`;
      queryParams.push(status);
    }
    if (position) {
      sql += ` AND e.position ILIKE $${paramIndex++}`;
      queryParams.push(`%${position}%`);
    }

    // 3. 전체 개수 조회
    const countSql = `SELECT COUNT(*) FROM (${sql}) as subquery`;
    const countRes = await query<{ count: string }>(countSql, queryParams);
    const totalElements = parseInt(countRes.rows[0].count, 10);

    // 4. 정렬 처리
    // 사용자 요청: 부서별 그룹핑(ASC) + 최신순(DESC) + 이름 오름차순(1->10) 자연 정렬
    // 부서 내에서 사원들이 이름순(1, 2, ... 10)으로 정렬되도록 구성
    let orderBy = 'e.department_id ASC, e.created_at DESC, LENGTH(e.name) ASC, e.name ASC';
    if (sort) {
      const [field, direction] = sort.split(',');
      const validFields = ['name', 'email', 'created_at', 'status', 'position'];
      if (validFields.includes(field)) {
        const dir = direction?.toLowerCase() === 'asc' ? 'ASC' : 'DESC';
        // 부서별 정렬은 항상 유지하고, 선택된 필드와 자연 정렬을 순차적으로 적용
        orderBy = `e.department_id ASC, e.${field} ${dir}, LENGTH(e.name) ASC, e.name ASC`;
      }
    }

    // 5. 페이지네이션 및 최종 조회
    sql += ` ORDER BY ${orderBy} LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    queryParams.push(size, offset);

    const result = await query(sql, queryParams);

    return NextResponse.json({
      message: '사원 목록 조회에 성공했습니다.',
      data: {
        content: result.rows,
        page: page,
        size: size,
        total_elements: totalElements,
      },
    });
  } catch (error) {
    console.error('Database query error:', error);
    return NextResponse.json(
      { message: '사원 목록 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
