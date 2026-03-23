import { query } from '@/shared/lib/db';

export interface EmployeeListFilters {
  page?: number;
  size?: number;
  keyword?: string | null;
  departmentId?: string | null;
  status?: string | null;
  position?: string | null;
  sort?: string | null;
}

export interface EmployeeListResult {
  content: any[];
  page: number;
  size: number;
  total_elements: number;
}

/**
 * 사원 목록을 조회하는 서비스 함수
 * @param {EmployeeListFilters} filters - 조회 필터 조건
 * @returns {Promise<EmployeeListResult>} 사원 목록 및 페이징 정보
 */
export async function getEmployeeList(filters: EmployeeListFilters): Promise<EmployeeListResult> {
  const page = filters.page ?? 0;
  const size = filters.size ?? 20;
  const { keyword, departmentId, status, position, sort } = filters;
  const offset = page * size;

  try {
    // 1. 공통 WHERE 절 및 파라미터 구성
    let whereClause = `WHERE 1=1`;
    const queryParams: any[] = [];
    let paramIndex = 1;

    if (keyword) {
      whereClause += ` AND (e.name ILIKE $${paramIndex} OR e.login_id ILIKE $${paramIndex} OR e.email ILIKE $${paramIndex})`;
      queryParams.push(`%${keyword}%`);
      paramIndex++;
    }
    if (departmentId) {
      whereClause += ` AND e.department_id = $${paramIndex++}`;
      queryParams.push(departmentId);
    }
    if (status) {
      whereClause += ` AND e.status = $${paramIndex++}::employee_status`;
      queryParams.push(status);
    }
    if (position) {
      whereClause += ` AND e.position ILIKE $${paramIndex++}`;
      queryParams.push(`%${position}%`);
    }

    // 2. 전체 개수 조회
    const countSql = `SELECT COUNT(e.employee_id) FROM employee e ${whereClause}`;
    const countRes = await query<{ count: string }>(countSql, queryParams);
    const totalElements = parseInt(countRes.rows[0].count, 10);

    // 3. 데이터 조회 (필요할 때만 JOIN)
    let sql = `
      SELECT 
        e.employee_id::text, e.company_id::text, e.department_id::text,
        d.name as department_name,
        e.login_id, e.name, e.email, e.position,
        e.is_first_login, e.is_blocked, e.status::text as status,
        e.created_at, e.updated_at
      FROM employee e
      LEFT JOIN department d ON e.department_id = d.department_id
      ${whereClause}
    `;

    // 4. 정렬 처리
    let orderBy = 'e.department_id ASC, e.created_at DESC, e.name ASC';
    if (sort) {
      const [field, direction] = sort.split(',');
      const validFields = ['name', 'email', 'created_at', 'status', 'position'];
      if (validFields.includes(field)) {
        const dir = direction?.toLowerCase() === 'asc' ? 'ASC' : 'DESC';
        orderBy = `e.department_id ASC, e.${field} ${dir}, e.name ASC`;
      }
    }

    // 5. 페이지네이션 추가
    const finalParamIndex = paramIndex;
    sql += ` ORDER BY ${orderBy} LIMIT $${finalParamIndex} OFFSET $${finalParamIndex + 1}`;
    queryParams.push(size, offset);

    const result = await query(sql, queryParams);

    return {
      content: result.rows,
      page,
      size,
      total_elements: totalElements,
    };
  } catch (error) {
    console.error('Service layer query error:', error);
    throw error;
  }
}
