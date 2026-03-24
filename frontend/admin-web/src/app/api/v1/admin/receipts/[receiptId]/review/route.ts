import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import redis from '@/shared/lib/redis';
import { verifyJwt } from '@/shared/lib/jwt';
import { ReceiptReviewRequest, ReceiptReviewResponse } from '@/features/receipt-management/model/types';

/**
 * 영수증 승인/반려 처리 API
 * @param {NextRequest} req 요청 객체
 * @param {Object} context 경로 변수 포함 컨텍스트
 * @returns {Promise<NextResponse>} 검토 처리 응답
 */
export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ receiptId: string }> }
): Promise<NextResponse> {
  const { receiptId } = await params;

  try {
    const authHeader = req.headers.get('Authorization');
    const token = authHeader?.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

    // 우선 Access Token을 확인하고, 없으면 Refresh Token으로 관리자 정보를 조회
    let adminId: number | null = null;

    if (token) {
      const payload = await verifyJwt(token).catch(() => null);
      if (payload && (typeof payload.adminId === 'number' || typeof payload.adminId === 'string')) {
        const parsedAdminId = Number(payload.adminId);
        if (Number.isFinite(parsedAdminId)) {
          adminId = parsedAdminId;
        }
      }
    }

    if (!adminId) {
      const refreshToken = req.cookies.get('refresh_token')?.value;
      if (!refreshToken) {
        return NextResponse.json({ message: '인증 정보가 없습니다.' }, { status: 401 });
      }

      const refreshPayload = await verifyJwt(refreshToken).catch(() => null);
      const jti = refreshPayload && typeof refreshPayload.jti === 'string'
        ? refreshPayload.jti
        : null;

      if (!jti) {
        return NextResponse.json({ message: '유효하지 않은 토큰입니다.' }, { status: 401 });
      }

      const sessionStr = await redis.get(`rt_session:${jti}`);
      if (!sessionStr) {
        return NextResponse.json({ message: '세션이 만료되었습니다.' }, { status: 401 });
      }

      const sessionData = JSON.parse(sessionStr);
      adminId = typeof sessionData.adminId === 'number' ? sessionData.adminId : null;
    }

    if (!adminId) {
      return NextResponse.json({ message: '유효하지 않은 토큰입니다.' }, { status: 401 });
    }

    const body = (await req.json()) as ReceiptReviewRequest;
    const { status, comment } = body;

    if (status !== 'APPROVED' && status !== 'REJECTED') {
      return NextResponse.json({ message: '허용되지 않은 상태 값입니다.' }, { status: 400 });
    }

    const updateSql = `
      UPDATE receipt
      SET
        ocr_status = $1,
        confirmed_at = NOW(),
        confirmed_by = $2,
        comment = $3,
        updated_at = NOW()
      WHERE receipt_id = $4
      RETURNING receipt_id::integer, ocr_status::text, confirmed_by::integer, confirmed_at::text
    `;

    const nextStatus = status === 'APPROVED' ? 'SUCCESS' : 'FAILED';
    const trimmedComment = comment ? comment.trim().slice(0, 200) : null;
    const result = await query<any>(updateSql, [nextStatus, adminId, trimmedComment, receiptId]);

    if (result.rows.length === 0) {
      return NextResponse.json({ message: '영수증 내역을 찾을 수 없습니다.' }, { status: 404 });
    }

    const row = result.rows[0];

    const responseBody: ReceiptReviewResponse = {
      message: '영수증 검토 처리에 성공했습니다.',
      data: {
        receipt_id: row.receipt_id,
        status: status,
        reviewed_by: row.confirmed_by,
        reviewed_at: row.confirmed_at,
      },
    };

    return NextResponse.json(responseBody, { status: 200 });
  } catch (error) {
    console.error('영수증 검토 처리 중 Database error:', error);
    return NextResponse.json(
      { message: '검토 처리 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
