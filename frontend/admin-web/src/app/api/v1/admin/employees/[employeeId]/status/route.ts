import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';

/**
 * 사원 상태(활성/비활성) 변경 API
 * @param {NextRequest} req 요청 객체
 * @param {Object} context 경로 파라미터 컨텍스트
 * @returns {Promise<NextResponse>} 업데이트 결과 응답
 */
export async function PATCH(
  req: NextRequest, 
  { params }: { params: Promise<{ employeeId: string }> }
): Promise<NextResponse> {
  const { employeeId } = await params;

  try {
    const body = await req.json();
    const { status } = body;

    // 1. 유효성 검사
    if (!status || !['ACTIVE', 'INACTIVE'].includes(status)) {
      return NextResponse.json(
        { errorCode: 'INVALID_PARAMETER', message: '상태 값이 올바르지 않습니다.', data: null },
        { status: 400 }
      );
    }

    // 2. 존재 여부 확인
    const checkRes = await query('SELECT employee_id FROM employee WHERE employee_id = $1', [employeeId]);
    if (checkRes.rows.length === 0) {
      return NextResponse.json(
        { errorCode: 'NOT_FOUND', message: '해당 사원을 찾을 수 없습니다.', data: null },
        { status: 404 }
      );
    }

    // 3. 상태 업데이트
    const updateSql = `
      UPDATE employee 
      SET status = $1::employee_status, updated_at = CURRENT_TIMESTAMP 
      WHERE employee_id = $2
    `;
    await query(updateSql, [status, employeeId]);

    return NextResponse.json({
      message: '사원 상태가 성공적으로 변경되었습니다.',
      data: {
        employeeId: parseInt(employeeId, 10),
        status: status
      }
    });

  } catch (error) {
    console.error('Status update error:', error);
    return NextResponse.json(
      { errorCode: 'INTERNAL_SERVER_ERROR', message: '상태 변경 중 오류가 발생했습니다.', data: null },
      { status: 500 }
    );
  }
}
