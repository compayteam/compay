import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';

/**
 * 사원의 결제 차단 해제 API
 * @param {NextRequest} req 요청 객체
 * @param {Object} context 경로 파라미터 컨텍스트
 * @returns {Promise<NextResponse>} 처리 결과 응답
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ employeeId: string }> }
): Promise<NextResponse> {
  const { employeeId } = await params;

  try {
    const checkRes = await query(
      'SELECT employee_id, is_blocked FROM employee WHERE employee_id = $1',
      [employeeId]
    );

    if (checkRes.rows.length === 0) {
      return NextResponse.json(
        { errorCode: 'NOT_FOUND', message: '사원을 찾을 수 없습니다.', data: null },
        { status: 404 }
      );
    }

    await query(
      'UPDATE employee SET is_blocked = false, updated_at = CURRENT_TIMESTAMP WHERE employee_id = $1',
      [employeeId]
    );

    return NextResponse.json({
      message: '사원 결제 차단이 해제되었습니다.',
      data: {
        employeeId: parseInt(employeeId, 10),
        isBlocked: false
      }
    });
  } catch (error) {
    console.error('Payment unblock error:', error);
    return NextResponse.json(
      { errorCode: 'INTERNAL_SERVER_ERROR', message: '서버 오류가 발생했습니다.', data: null },
      { status: 500 }
    );
  }
}
