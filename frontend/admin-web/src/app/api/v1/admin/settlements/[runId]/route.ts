import { NextRequest, NextResponse } from 'next/server';
import { getSettlementRunById } from '@/services/settlement.service';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ runId: string }> }
): Promise<NextResponse> {
  const { runId } = await params;

  try {
    const data = await getSettlementRunById(runId);

    if (!data) {
      return NextResponse.json({ message: '정산 실행 정보를 찾을 수 없습니다.' }, { status: 404 });
    }

    return NextResponse.json({
      message: '정산 상세 정보 조회에 성공했습니다.',
      data,
    });
  } catch (error) {
    console.error('Settlement detail API error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
