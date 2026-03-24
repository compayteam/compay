import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import { signRefreshToken } from '@/shared/lib/jwt';

/**
 * admin 테이블 레코드 타입
 */
interface AdminRecord {
  admin_id: number;
  company_id: number;
  email: string;
  name: string;
  oauth_id: string;
}

/**
 * SSAFY SSO 인가 코드 콜백 핸들러
 *
 * 흐름:
 * 1. code → SSAFY Access Token 교환
 * 2. Access Token → SSAFY 사용자 정보 조회 (userId = oauth_id)
 * 3. oauth_id로 admin 테이블 조회
 * 4. 등록된 관리자 → 자체 JWT 발급, 쿠키 설정, /dashboard 리다이렉트
 * 5. 미등록 → /login?error=unauthorized 리다이렉트
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'https://j14b108.p.ssafy.io';

  // SSAFY 응답은 'Code' 혹은 'code' 파라미터로 올 수 있음
  const code = searchParams.get('Code') || searchParams.get('code');

  if (!code) {
    return NextResponse.redirect(new URL('/login?error=no_code', baseUrl));
  }

  try {
    // 1. 인가 코드 → Access Token 교환
    const tokenResponse = await fetch('https://project.ssafy.com/ssafy/oauth2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: process.env.SSAFY_CLIENT_ID!,
        client_secret: process.env.SSAFY_SECRET!,
        redirect_uri: process.env.SSAFY_REDIRECT_URI!,
        code,
      }),
    });

    if (!tokenResponse.ok) {
      console.error('SSAFY 토큰 교환 실패:', tokenResponse.status, await tokenResponse.text());
      return NextResponse.redirect(new URL('/login?error=token_exchange_failed', baseUrl));
    }

    const tokenData = await tokenResponse.json();
    const accessToken = tokenData.access_token;

    // 2. Access Token → 사용자 정보 조회
    const userInfoResponse = await fetch('https://project.ssafy.com/ssafy/resources/userInfo', {
      headers: {
        'Authorization': `${tokenData.token_type} ${accessToken}`,
        'Content-Type': 'application/x-www-form-urlencoded;charset=utf-8',
      },
    });

    if (!userInfoResponse.ok) {
      console.error('SSAFY 사용자 정보 조회 실패:', userInfoResponse.status, await userInfoResponse.text());
      return NextResponse.redirect(new URL('/login?error=userinfo_failed', baseUrl));
    }

    const userInfo = await userInfoResponse.json();
    const oauthId = userInfo.email;

    // 3. admin 테이블에서 oauth_id로 조회
    const result = await query<AdminRecord>(
      'SELECT admin_id, company_id, email, name, oauth_id FROM admin WHERE oauth_id = $1',
      [oauthId]
    );

    if (result.rows.length === 0) {
      console.warn('미등록 관리자 로그인 시도:', oauthId);
      return NextResponse.redirect(new URL('/login?error=unauthorized', baseUrl));
    }

    const admin = result.rows[0];

    // 4. Refresh Token 발급 및 Redis 세션 저장
    const jti = crypto.randomUUID();
    const refreshToken = await signRefreshToken(jti);

    // Redis에 저장할 실제 세션 데이터
    const payload = {
      adminId: Number(admin.admin_id),
      companyId: Number(admin.company_id),
      name: admin.name,
      email: admin.email,
    };

    // Redis에 세션 정보 저장 (키: rt_session:{jti}, 만료: 7일)
    const redisModule = await import('@/shared/lib/redis');
    const redis = redisModule.default;
    await redis.set(`rt_session:${jti}`, JSON.stringify(payload), 'EX', 60 * 60 * 24 * 7); // 7일

    // 5. httpOnly 쿠키 설정 + /dashboard 리다이렉트
    const response = NextResponse.redirect(new URL('/dashboard', baseUrl));
    response.cookies.set('refresh_token', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7일
      path: '/',
    });

    return response;
  } catch (error) {
    console.error('OAuth 로그인 처리 중 오류:', error);
    return NextResponse.redirect(new URL('/login?error=server_error', baseUrl));
  }
}
