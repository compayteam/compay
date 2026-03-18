import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

/**
 * 인증이 필요하지 않은 경로 목록
 */
const PUBLIC_PATHS = ['/login', '/api/v1/admin/login', '/api/health'];

/**
 * JWT 토큰 검증
 */
const verifyToken = async (token: string): Promise<boolean> => {
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) return false;
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
};

/**
 * 인증 미들웨어
 * - (admin) 경로 접근 시 admin_token 쿠키의 JWT 검증
 * - 유효하지 않으면 /login으로 리다이렉트
 * - PUBLIC_PATHS는 인증 bypass
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // public 경로는 bypass
  if (PUBLIC_PATHS.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // API 요청 여부 확인
  const isApiRequest = pathname.startsWith('/api/');

  // Refresh Token (쿠키) 존재 여부 확인
  const token = req.cookies.get('refresh_token')?.value;

  if (!token) {
    return isApiRequest 
      ? NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      : NextResponse.redirect(new URL('/login', req.url));
  }

  // RT 서명 검증 (API 접근 전에 최소한의 유효성 검사)
  const isValid = await verifyToken(token);
  if (!isValid) {
    const response = isApiRequest
      ? NextResponse.json({ error: 'Invalid Token' }, { status: 401 })
      : NextResponse.redirect(new URL('/login', req.url));
    
    response.cookies.delete('refresh_token');
    return response;
  }

  return NextResponse.next();
}

/**
 * 미들웨어 적용 경로 설정
 * - 정적 자원, _next 등은 제외
 */
export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
