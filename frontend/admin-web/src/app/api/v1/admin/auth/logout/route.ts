import { NextRequest, NextResponse } from 'next/server';
import { verifyJwt } from '@/shared/lib/jwt';
import redis from '@/shared/lib/redis';

/**
 * 로그아웃 API
 * 
 * 흐름:
 * 1. 쿠키에서 refresh_token 추출
 * 2. 서명 검증 후 jti 확보
 * 3. Redis에서 해당 jti를 가진 세션 삭제
 * 4. refresh_token 쿠키 제거 후 200 OK
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const currentRefreshToken = req.cookies.get('refresh_token')?.value;

    const response = NextResponse.json({ message: 'Logged out successfully' }, { status: 200 });
    
    // 쿠키는 무조건 삭제
    response.cookies.delete('refresh_token');

    if (currentRefreshToken) {
      const payload = await verifyJwt(currentRefreshToken).catch(() => null);
      if (payload && payload.jti) {
        await redis.del(`rt_session:${payload.jti}`);
      }
    }

    return response;
  } catch (error) {
    console.error('Logout error:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
