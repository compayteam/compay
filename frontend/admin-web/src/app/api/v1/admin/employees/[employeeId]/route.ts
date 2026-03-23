import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';

/**
 * 사원 기본 정보 수정 API
 * @param {NextRequest} req 요청 객체
 * @param {Object} context 경로 파라미터 컨텍스트
 * @returns {Promise<NextResponse>} 수정 결과 응답
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ employeeId: string }> }
): Promise<NextResponse> {
  const { employeeId } = await params;
  
  try {
    const body = await req.json();
    const { departmentId, position, isBlocked } = body;

    // 1. 최소 하나 이상의 수정 필드가 있어야 함
    if (departmentId === undefined && position === undefined && isBlocked === undefined) {
      return NextResponse.json(
        { errorCode: 'MISSING_PARAMETER', message: '이메일, 닉네임, 비밀번호를 입력하지 않을 경우 발생하는 오류', data: null },
        { status: 400 }
      );
    }

    // 2. 사원 존재 여부 확인
    const checkRes = await query('SELECT employee_id FROM employee WHERE employee_id = $1', [employeeId]);
    if (checkRes.rows.length === 0) {
      return NextResponse.json(
        { errorCode: 'NOT_FOUND', message: '사원을 찾을 수 없습니다.', data: null },
        { status: 404 }
      );
    }

    // 3. 동적 업데이트 쿼리 구성
    const updates: string[] = [];
    const values: any[] = [];
    let paramIndex = 1;

    if (departmentId !== undefined) {
      updates.push(`department_id = $${paramIndex++}`);
      values.push(departmentId);
    }
    if (position !== undefined) {
      updates.push(`position = $${paramIndex++}`);
      values.push(position);
    }
    if (isBlocked !== undefined) {
      updates.push(`is_blocked = $${paramIndex++}`);
      values.push(isBlocked);
    }

    // updated_at 자동 갱신
    updates.push(`updated_at = CURRENT_TIMESTAMP`);
    
    // WHERE 절을 위한 ID
    values.push(employeeId); 

    const sql = `
      UPDATE employee 
      SET ${updates.join(', ')} 
      WHERE employee_id = $${paramIndex}
      RETURNING employee_id, updated_at
    `;

    const result = await query(sql, values);
    const updatedEmployee = result.rows[0];

    return NextResponse.json({
      message: '사원 정보가 수정되었습니다.',
      data: {
        employeeId: parseInt(updatedEmployee.employee_id, 10),
        updatedAt: updatedEmployee.updated_at
      }
    });

  } catch (error) {
    console.error('Member modification error:', error);
    return NextResponse.json(
      { errorCode: 'INTERNAL_SERVER_ERROR', message: '서버 오류가 발생했습니다.', data: null },
      { status: 500 }
    );
  }
}
