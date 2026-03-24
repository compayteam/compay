import { NextRequest, NextResponse } from 'next/server';
import { getDepartmentStats } from '@/services/statistics/department-stats.service';
import type { StatMetric } from '@/services/statistics/types';

/**
 * 부서별 결제 통계 API (바 차트)
 * GET /api/v1/admin/analytics/payments/by-department
 * ?from=2026-03-01&to=2026-03-05&metric=AMOUNT&top=15
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);

  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const metric = (searchParams.get('metric') ?? 'AMOUNT').toUpperCase() as StatMetric;
  const top = parseInt(searchParams.get('top') ?? '10', 10);

  if (!from || !to) {
    return NextResponse.json(
      { errorCode: 'MISSING_PARAMS', message: 'from, to 파라미터는 필수입니다.', data: null },
      { status: 400 },
    );
  }

  const validMetrics: StatMetric[] = ['AMOUNT', 'COUNT'];
  if (!validMetrics.includes(metric)) {
    return NextResponse.json(
      { errorCode: 'INVALID_METRIC', message: 'metric은 AMOUNT, COUNT 중 하나여야 합니다.', data: null },
      { status: 400 },
    );
  }

  try {
    const data = await getDepartmentStats({ from, to, metric, top });
    return NextResponse.json({ message: '부서별 통계 조회에 성공했습니다.', data });
  } catch (error) {
    console.error('[analytics/payments/by-department] error:', error);
    return NextResponse.json(
      { errorCode: 'SERVER_ERROR', message: '서버 오류가 발생했습니다.', data: null },
      { status: 500 },
    );
  }
}
