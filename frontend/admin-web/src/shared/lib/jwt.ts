import { SignJWT, jwtVerify, JWTPayload } from 'jose';

/**
 * JWT Payload 타입
 */
export interface AdminJwtPayload extends JWTPayload {
  adminId: number;
  companyId: number;
  name: string;
  email: string;
}

/**
 * Refresh Token Payload 타입 (UUID만 포함)
 */
export interface RefreshJwtPayload extends JWTPayload {
  jti: string;
}

/**
 * JWT 서명용 비밀키 (환경변수에서 가져옴)
 */
const getSecret = () => {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('JWT_SECRET 환경변수가 설정되지 않았습니다.');
  }
  return new TextEncoder().encode(secret);
};

/**
 * Access Token 생성 (수명: 30분)
 * @param payload 관리자 정보
 * @returns 서명된 JWT 문자열
 */
export const signAccessToken = async (payload: Omit<AdminJwtPayload, keyof JWTPayload>): Promise<string> => {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('30m')
    .sign(getSecret());
};

/**
 * Refresh Token 생성 (수명: 7일)
 * @param jti 완벽히 랜덤으로 생성된 고유 식별자(UUID)
 * @returns 서명된 JWT 문자열
 */
export const signRefreshToken = async (jti: string): Promise<string> => {
  return new SignJWT({ jti })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getSecret());
};

/**
 * Access Token / Refresh Token 공통 검증 및 payload 반환
 * @param token JWT 문자열
 * @returns 검증된 payload (타입 단언 없이 JWTPayload 반환)
 */
export const verifyJwt = async (token: string): Promise<JWTPayload> => {
  const { payload } = await jwtVerify(token, getSecret());
  return payload;
};
