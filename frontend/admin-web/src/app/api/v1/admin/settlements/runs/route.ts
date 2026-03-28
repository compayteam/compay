import { NextRequest, NextResponse } from 'next/server';
import { getSettlementRuns } from '@/services/settlement.service';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  
  const page = parseInt(searchParams.get('page') || '0', 10);
  const size = parseInt(searchParams.get('size') || '20', 10);

  try {
    const data = await getSettlementRuns(page, size);

    return NextResponse.json({
      message: '정산 실행 이력 조회에 성공했습니다.',
      data,
    });
  } catch (error) {
    console.error('Settlement runs API error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
