import { NextRequest, NextResponse } from 'next/server';
import { jwtVerify } from 'jose';

/**
 * 인증이 필요하지 않은 경로 목록
 */
const PUBLIC_PATHS = ['/login', '/api/v1/admin/login', '/api/health', '/api/v1/admin/auth/test-login', '/api/v1/admin/auth/logout'];

/**
 * Edge Runtime이 초기화될 때 한 번만 계산 (매 요청마다 encode하지 않음)
 * TextEncoder.encode()가 요청마다 반복 실행되면 불필요한 CPU 낭비가 발생함
 */
const SECRET_KEY = process.env.JWT_SECRET
  ? new TextEncoder().encode(process.env.JWT_SECRET)
  : null;

/**
 * JWT 토큰 검증
 */
const verifyToken = async (token: string): Promise<boolean> => {
  if (!SECRET_KEY) return false;
  try {
    await jwtVerify(token, SECRET_KEY);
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

  // 1. Authorization 헤더 확인 (Access Token)
  const authHeader = req.headers.get('Authorization');
  if (authHeader?.startsWith('Bearer ')) {
    const accessToken = authHeader.split(' ')[1];
    const isAtValid = await verifyToken(accessToken);
    if (isAtValid) {
      return NextResponse.next();
    }
    // AT가 있는데 유효하지 않은 경우 -> API 요청이면 401 반환 (프론트가 RT로 갱신 시도하도록)
    if (isApiRequest) {
      return NextResponse.json({ error: 'Expired or Invalid Access Token' }, { status: 401 });
    }
  }

  // 2. Refresh Token (쿠키) 확인 (SSR 또는 초기 진입용)
  const refreshToken = req.cookies.get('refresh_token')?.value;

  if (!refreshToken) {
    return isApiRequest 
      ? NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
      : NextResponse.redirect(new URL('/login', req.url));
  }

  const isRtValid = await verifyToken(refreshToken);
  if (!isRtValid) {
    const response = isApiRequest
      ? NextResponse.json({ error: 'Invalid Refresh Token' }, { status: 401 })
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
