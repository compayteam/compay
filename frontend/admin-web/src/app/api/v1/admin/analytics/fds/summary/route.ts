import { NextRequest, NextResponse } from 'next/server';
import { getFdsSummary } from '@/services/statistics/fds-summary.service';

/**
 * FDS (이상거래 탐지) 요약 통계 API
 * GET /api/v1/admin/analytics/fds/summary
 * ?from=2026-03-01&to=2026-03-05
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);

  const from = searchParams.get('from');
  const to = searchParams.get('to');

  if (!from || !to) {
    return NextResponse.json(
      { errorCode: 'MISSING_PARAMS', message: 'from, to 파라미터는 필수입니다.', data: null },
      { status: 400 },
    );
  }

  try {
    const data = await getFdsSummary({ from, to });
    return NextResponse.json({
      message: 'FDS 통계 조회에 성공했습니다.',
      data
    });
  } catch (error) {
    console.error('[api/v1/admin/analytics/fds/summary] error:', error);
    return NextResponse.json(
      { errorCode: 'SERVER_ERROR', message: '서버 오류가 발생했습니다.', data: null },
      { status: 500 },
    );
  }
}
