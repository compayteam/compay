import { NextResponse } from 'next/server';

/**
 * 시스템 상태 확인을 위한 API 엔드포인트
 * @returns {Promise<NextResponse>} 시스템 상태 및 타임스탬프
 */
export async function GET(): Promise<NextResponse> {
  return NextResponse.json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    message: '서비스가 정상적으로 작동 중입니다.',
  });
}
