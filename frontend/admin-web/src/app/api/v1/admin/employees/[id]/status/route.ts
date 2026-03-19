import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';

/**
 * 사원 상태(활성/비활성) 수정 API
 * @param {NextRequest} req 요청 객체
 * @param {Object} context 경로 파라미터 컨텍스트
 * @returns {Promise<NextResponse>} 결과 응답
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
): Promise<NextResponse> {
  const { id } = await params;
  
  try {
    const { status } = await req.json();

    if (!status || !['ACTIVE', 'INACTIVE'].includes(status)) {
      return NextResponse.json(
        { message: '유효하지 않은 상태 값입니다.' },
        { status: 400 }
      );
    }

    // 1. 사원 존재 여부 확인
    const checkSql = 'SELECT employee_id FROM employee WHERE employee_id = $1';
    const checkRes = await query(checkSql, [id]);

    if (checkRes.rowCount === 0) {
      return NextResponse.json(
        { message: '해당 사원을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    // 2. 상태 업데이트
    const updateSql = `
      UPDATE employee 
      SET status = $1::employee_status, updated_at = CURRENT_TIMESTAMP 
      WHERE employee_id = $2
    `;
    await query(updateSql, [status, id]);

    return NextResponse.json({
      message: '사원 상태가 성공적으로 변경되었습니다.'
    });
  } catch (error) {
    console.error('Database update error:', error);
    return NextResponse.json(
      { message: '사원 상태 변경 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
