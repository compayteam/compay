import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { verifyJwt, signAccessToken, signRefreshToken } from '@/shared/lib/jwt';
import redis from '@/shared/lib/redis';

/**
 * 토큰 재발급 응답 포맷
 */
interface RefreshResponse {
  accessToken: string;
  adminId: number;
  name: string;
  email: string;
}

/**
 * Access Token 갱신 (Refresh Token Rotation)
 * 
 * 흐름:
 * 1. 쿠키에서 refresh_token 추출
 * 2. JWT 서명 검증 및 payload 획득
 * 3. Redis에서 해당 adminId의 저장된 RT와 쿠키의 RT가 일치하는지 확인
 * 4. 일치 시 -> 새 AT 발급 (30m), 새 RT 발급 (7d)
 * 5. 새 RT를 Redis에 덮어쓰기 (RTR) 및 쿠키 설정
 * 6. 새 AT를 JSON 응답으로 반환 (프론트가 메모리에 저장)
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const currentRefreshToken = req.cookies.get('refresh_token')?.value;

    if (!currentRefreshToken) {
      return NextResponse.json({ message: 'Refresh token is missing' }, { status: 401 });
    }

    // 1. RT 자체의 서명 및 만료 기간 검증
    const payload = await verifyJwt(currentRefreshToken).catch(() => null);
    if (!payload) {
      // 검증 실패(만료되거나 변조된 토큰) -> 쿠키 삭제 유도
      const response = NextResponse.json({ message: 'Invalid or expired refresh token' }, { status: 401 });
      response.cookies.delete('refresh_token');
      return response;
    }

    // 2. Redis에 저장된 RT와 대조 (jti 기반)
    const jti = payload.jti as string;
    if (!jti) {
      const response = NextResponse.json({ message: 'Invalid token payload' }, { status: 401 });
      response.cookies.delete('refresh_token');
      return response;
    }

    const redisStoredSessionStr = await redis.get(`rt_session:${jti}`);

    if (!redisStoredSessionStr) {
      // 탈취된 토큰 사용이 의심되거나 이미 로그아웃된 상태 -> 방어적 조치로 거부
      const response = NextResponse.json({ message: 'Refresh token rotation failed. Please login again.' }, { status: 401 });
      response.cookies.delete('refresh_token');
      return response;
    }

    const sessionData = JSON.parse(redisStoredSessionStr);
    const normalizedSessionData = {
      ...sessionData,
      adminId: Number(sessionData.adminId),
      companyId: Number(sessionData.companyId),
    };

    // 3. 새로운 AT, RT 발급 (RTR)
    const newAccessToken = await signAccessToken(normalizedSessionData);
    const newJti = crypto.randomUUID();
    const newRefreshToken = await signRefreshToken(newJti);

    // 4. Redis 최신화 (기존 세션 삭제 및 새 세션 저장)
    await redis.del(`rt_session:${jti}`);
    await redis.set(`rt_session:${newJti}`, JSON.stringify(normalizedSessionData), 'EX', 60 * 60 * 24 * 7); // 7일

    // 5. 응답과 함께 새로운 쿠키 세팅
    const responseBody: RefreshResponse = {
      accessToken: newAccessToken,
      adminId: normalizedSessionData.adminId,
      name: normalizedSessionData.name,
      email: normalizedSessionData.email,
    };

    const response = NextResponse.json(responseBody, { status: 200 });
    
    response.cookies.set('refresh_token', newRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7일
      path: '/',
    });

    return response;

  } catch (error) {
    console.error('Refresh Token 처리 중 오류 발생:', error);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}
