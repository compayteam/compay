import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import crypto from 'crypto';
import { getEmployeeList } from '@/services/employee.service';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  
  const filters = {
    page: parseInt(searchParams.get('page') || '0', 10),
    size: parseInt(searchParams.get('size') || '20', 10),
    keyword: searchParams.get('keyword'),
    departmentId: searchParams.get('departmentId'),
    status: searchParams.get('status'),
    position: searchParams.get('position'),
    sort: searchParams.get('sort'),
  };

  try {
    const data = await getEmployeeList(filters);

    return NextResponse.json({
      message: '사원 목록 조회에 성공했습니다.',
      data,
    });
  } catch (error) {
    console.error('Database query error:', error);
    return NextResponse.json({ message: '오류 발생', error: String(error) }, { status: 500 });
  }
}

/**
 * 사원 생성 API
 * @param {NextRequest} req 요청 객체
 * @returns {Promise<NextResponse>} 생성 결과 응답
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    const { companyId, departmentId, loginId, password, name, email, position } = body;

    // 1. 필수 파라미터 및 형식 체크
    if (!companyId || !departmentId || !loginId || !password || !name || !email) {
      return NextResponse.json(
        { errorCode: 'INVALID_PARAMETER', message: '요청 값이 올바르지 않습니다.', data: null },
        { status: 400 }
      );
    }

    // 2. 로그인 아이디 중복 체크
    const existingLogin = await query('SELECT employee_id FROM employee WHERE login_id = $1', [loginId]);
    if (existingLogin.rows.length > 0) {
      return NextResponse.json(
        { errorCode: 'DUPLICATE_LOGIN_ID', message: '이미 존재하는 사원 ID 입니다.', data: null },
        { status: 400 }
      );
    }

    // 3. 비밀번호 해싱 (sha256)
    const passwordHash = crypto.createHash('sha256').update(password).digest('hex');

    // 4. 사원 ID 생성 (Max + 1 전략)
    const maxIdRes = await query('SELECT COALESCE(MAX(employee_id), 0) + 1 as next_id FROM employee');
    const employeeId = maxIdRes.rows[0].next_id;

    // 5. DB 삽입
    const insertSql = `
      INSERT INTO employee (
        employee_id, company_id, department_id, login_id, password_hash, name, email, position, 
        is_first_login, is_blocked, status, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, true, false, 'ACTIVE', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
      RETURNING employee_id, login_id, is_first_login, created_at
    `;
    
    const insertRes = await query(insertSql, [
      employeeId, companyId, departmentId, loginId, passwordHash, name, email, position
    ]);

    const newEmployee = insertRes.rows[0];

    return NextResponse.json({
      message: '사원 계정이 생성되었습니다.',
      data: {
        employeeId: parseInt(newEmployee.employee_id, 10),
        loginId: newEmployee.login_id,
        isFirstLogin: newEmployee.is_first_login,
        createdAt: newEmployee.created_at
      }
    });

  } catch (error) {
    console.error('Member creation error:', error);
    return NextResponse.json(
      { errorCode: 'INTERNAL_SERVER_ERROR', message: '서버 오류가 발생했습니다.', data: null },
      { status: 500 }
    );
  }
}
