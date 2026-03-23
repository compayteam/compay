import { NextRequest, NextResponse } from 'next/server';
import { signAccessToken } from '@/shared/lib/jwt';

/**
 * 포스트맨 테스트를 위한 임시 로그인 API
 * 실제 DB 조회 없이 고정된 테스트 계정 정보로 Access Token만 발급합니다.
 */
export async function POST(req: NextRequest) {
  // 테스트용 고정 데이터 (AdminJwtPayload 구조에 맞춤)
  const testAdmin = {
    adminId: 1,
    companyId: 1,
    name: '포스트맨 테스트 계정',
    email: 'test@compay.com',
  };

  try {
    const accessToken = await signAccessToken(testAdmin);

    return NextResponse.json({
      message: '테스트 계정 로그인 성공 (Access Token 발급)',
      data: {
        accessToken,
        admin: testAdmin
      }
    });
  } catch (error) {
    console.error('Test login error:', error);
    return NextResponse.json(
      { message: '토큰 발급 중 오류가 발생했습니다.', error: String(error) }, 
      { status: 500 }
    );
  }
}
