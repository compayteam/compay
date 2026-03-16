import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import { PaymentDetail } from '@/features/payment-management/model/types';

/**
 * 결제 내역 세부 조회 API (AWS RDS 연동)
 * @param {NextRequest} req 요청 객체
 * @param {Object} context 경로 변수 포함 컨텍스트
 * @returns {Promise<NextResponse>} 결제 상세 정보 응답
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ transactionId: string }> }
): Promise<NextResponse> {
  const transactionId = (await params).transactionId;

  try {
    // 1. 상세 정보 조회를 위한 대규모 조인 쿼리
    const sql = `
      SELECT 
        t.transaction_id::text,
        e.employee_id::text,
        e.name as employee_name,
        d.name as department_name,
        e.position,
        m.name as merchant_name,
        m.mcc_id::text,
        t.amount,
        t.status::text as status,
        t.approved_at,
        r.is_fds_flagged,
        rc.ocr_raw_data
      FROM transaction t
      JOIN request r ON t.request_id = r.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      JOIN department d ON e.department_id = d.department_id
      JOIN merchant m ON r.merchant_id = m.merchant_id
      LEFT JOIN receipt rc ON r.request_id = rc.request_id
      WHERE t.transaction_id = $1
    `;

    const result = await query<any>(sql, [transactionId]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: '결제 내역을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    const row = result.rows[0];

    // 2. OCR 데이터에서 아이템 추출 (Mock 처리 또는 JSON 파싱)
    let items = [];
    if (row.ocr_raw_data && typeof row.ocr_raw_data === 'object') {
      // 실제 구현에서는 OCR 스키마에 따라 파싱 로직 추가 필요
      items = row.ocr_raw_data.items || [];
    }

    // 3. FDS 위험도 데이터 조회 (최신 로그 기준)
    const fdsSql = `
      SELECT severity, amount 
      FROM fds_log 
      WHERE transaction_id = $1 
      ORDER BY created_at DESC LIMIT 1
    `;
    const fdsResult = await query<any>(fdsSql, [transactionId]);
    const fdsLog = fdsResult.rows[0];
    
    // 위험도 점수 맵핑 (Demo용 로직)
    const riskScore = fdsLog ? (fdsLog.severity === 'CRITICAL' ? 95 : fdsLog.severity === 'HIGH' ? 75 : 30) : 10;

    const detailData: PaymentDetail = {
      transaction_id: row.transaction_id,
      employee: {
        employee_id: row.employee_id,
        name: row.employee_name,
        department: row.department_name,
        position: row.position || '사원'
      },
      merchant: {
        merchant_name: row.merchant_name,
        mcc_id: row.mcc_id
      },
      payment: {
        amount: row.amount,
        currency: "KRW",
        status: row.status as any,
        approved_at: row.approved_at.toISOString()
      },
      receipt: {
        items: items.length > 0 ? items : [
          { item_name: "기본 품목(상세 미추출)", quantity: 1, unit_price: row.amount }
        ]
      },
      fds: {
        is_flagged: row.is_fds_flagged,
        risk_score: riskScore
      }
    };

    return NextResponse.json({
      message: "결제 상세 조회에 성공했습니다.",
      data: detailData
    });
  } catch (error) {
    console.error('Database query error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
