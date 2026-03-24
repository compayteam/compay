import { NextRequest, NextResponse } from 'next/server';
import { getPaymentTrend } from '@/services/statistics/payment-trend.service';
import type { TrendInterval, StatMetric } from '@/services/statistics/types';

/**
 * 결제 추이 통계 API (일/주/월 단위 라인 차트)
 * GET /api/v1/admin/analytics/payments/trend
 * ?from=2026-01-01&to=2026-03-05&interval=DAY&metric=AMOUNT&departmentId=3
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);

  const from = searchParams.get('from');
  const to = searchParams.get('to');
  const interval = (searchParams.get('interval') ?? 'DAY').toUpperCase() as TrendInterval;
  const metric = (searchParams.get('metric') ?? 'AMOUNT').toUpperCase() as StatMetric;
  const departmentId = searchParams.get('departmentId');
  const categoryId = searchParams.get('categoryId');
  const employeeId = searchParams.get('employeeId');
  const status = searchParams.get('status') ?? undefined;

  if (!from || !to) {
    return NextResponse.json(
      { errorCode: 'MISSING_PARAMS', message: 'from, to 파라미터는 필수입니다.', data: null },
      { status: 400 },
    );
  }

  const validIntervals: TrendInterval[] = ['DAY', 'WEEK', 'MONTH'];
  const validMetrics: StatMetric[] = ['AMOUNT', 'COUNT'];

  if (!validIntervals.includes(interval)) {
    return NextResponse.json(
      { errorCode: 'INVALID_INTERVAL', message: 'interval은 DAY, WEEK, MONTH 중 하나여야 합니다.', data: null },
      { status: 400 },
    );
  }
  if (!validMetrics.includes(metric)) {
    return NextResponse.json(
      { errorCode: 'INVALID_METRIC', message: 'metric은 AMOUNT, COUNT 중 하나여야 합니다.', data: null },
      { status: 400 },
    );
  }

  try {
    const data = await getPaymentTrend({
      from,
      to,
      interval,
      metric,
      departmentId,
      categoryId,
      employeeId,
      status,
    });
    return NextResponse.json({ message: '결제 추이 조회에 성공했습니다.', data });
  } catch (error) {
    console.error('[analytics/payments/trend] error:', error);
    return NextResponse.json(
      { errorCode: 'SERVER_ERROR', message: '서버 오류가 발생했습니다.', data: null },
      { status: 500 },
    );
  }
}
