import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import { PaymentDetail } from '@/features/payment-management/model/types';

interface PaymentDetailRow {
  transaction_id: string;
  employee_id: string;
  employee_name: string;
  department_name: string;
  position: string | null;
  merchant_name: string;
  mcc_id: string;
  amount: number | string;
  status: PaymentDetail['payment']['status'];
  approved_at: Date | string | null;
  is_fds_flagged: boolean | null;
  ocr_raw_data: unknown;
}

interface FdsLogRow {
  severity: string | null;
}

function normalizeReceiptItems(rawData: unknown, fallbackAmount: number) {
  const parsedData =
    typeof rawData === 'string'
      ? (() => {
          try {
            return JSON.parse(rawData);
          } catch {
            return null;
          }
        })()
      : rawData;

  const rawItems =
    parsedData &&
    typeof parsedData === 'object' &&
    Array.isArray((parsedData as { items?: unknown[] }).items)
      ? (parsedData as { items: unknown[] }).items
      : [];

  if (rawItems.length === 0) {
    return [
      {
        item_name: '기본 항목(상세 미제공)',
        quantity: 1,
        unit_price: fallbackAmount,
      },
    ];
  }

  return rawItems.map((item) => {
    const normalizedItem = typeof item === 'object' && item !== null ? (item as Record<string, unknown>) : {};
    const quantity = Number(normalizedItem.quantity);
    const unitPrice = Number(normalizedItem.unit_price);

    return {
      item_name: typeof normalizedItem.item_name === 'string' ? normalizedItem.item_name : '항목',
      quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
      unit_price: Number.isFinite(unitPrice) ? unitPrice : fallbackAmount,
    };
  });
}

function normalizeApprovedAt(value: unknown): string | null {
  if (value instanceof Date) {
    return value.toISOString();
  }

  if (typeof value === 'string' && value.length > 0) {
    return value;
  }

  return null;
}

/**
 * 결제 내역 상세 조회 API (AWS RDS 연동)
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ transactionId: string }> }
): Promise<NextResponse> {
  const transactionId = (await params).transactionId;

  try {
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

    const result = await query<PaymentDetailRow>(sql, [transactionId]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        { message: '결제 내역을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    const row = result.rows[0];
    const amount = Number(row.amount);
    const items = normalizeReceiptItems(row.ocr_raw_data, amount);

    const fdsSql = `
      SELECT severity, amount
      FROM fds_log
      WHERE transaction_id = $1
      ORDER BY created_at DESC LIMIT 1
    `;

    const fdsResult = await query<FdsLogRow>(fdsSql, [transactionId]);
    const fdsLog = fdsResult.rows[0];
    const riskScore = fdsLog ? (fdsLog.severity === 'CRITICAL' ? 95 : fdsLog.severity === 'HIGH' ? 75 : 30) : 10;

    const detailData: PaymentDetail = {
      transaction_id: row.transaction_id,
      employee: {
        employee_id: row.employee_id,
        name: row.employee_name,
        department: row.department_name,
        position: row.position || '사원',
      },
      merchant: {
        merchant_name: row.merchant_name,
        mcc_id: row.mcc_id,
      },
      payment: {
        amount,
        currency: 'KRW',
        status: row.status as PaymentDetail['payment']['status'],
        approved_at: normalizeApprovedAt(row.approved_at),
      },
      receipt: {
        items,
      },
      fds: {
        is_flagged: Boolean(row.is_fds_flagged),
        risk_score: riskScore,
      },
    };

    return NextResponse.json({
      message: '결제 상세 조회에 성공했습니다.',
      data: detailData,
    });
  } catch (error) {
    console.error('Database query error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
