import { NextRequest, NextResponse } from 'next/server';
import { getPaymentList } from '@/services/payment.service';

/**
 * 관리자용 결제 내역 목록 조회 API (Service Layer 연동)
 * @param {NextRequest} req 요청 객체
 * @returns {Promise<NextResponse>} 결제 내역 목록 응답
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  
  const filters = {
    page: parseInt(searchParams.get('page') || '0', 10),
    size: parseInt(searchParams.get('size') || '20', 10),
    employeeId: searchParams.get('employeeId'),
    status: searchParams.get('status'),
    from: searchParams.get('from'),
    to: searchParams.get('to'),
  };

  try {
    const data = await getPaymentList(filters);

    return NextResponse.json({
      message: '결제 내역 조회에 성공했습니다.',
      data,
    });
  } catch (error) {
    console.error('Database query error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
