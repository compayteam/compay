import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import { ReceiptDetail, ReceiptDetailResponse } from '@/features/receipt-management/model/types';
import { generateGetPresignedUrl } from '@/shared/lib/s3';

function toSafeNumber(value: unknown, fallback = 0): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function normalizeReceiptItems(rawItems: unknown[], fallbackAmount: number) {
  if (rawItems.length === 0) {
    return [
      {
        item_name: '기본 항목',
        quantity: 1,
        unit_price: fallbackAmount,
      },
    ];
  }

  return rawItems.map((item) => {
    const normalizedItem =
      typeof item === 'object' && item !== null ? (item as Record<string, unknown>) : {};
    const quantity = toSafeNumber(normalizedItem.quantity, 1);
    const unitPrice = toSafeNumber(normalizedItem.unit_price, fallbackAmount);

    return {
      item_name:
        typeof normalizedItem.item_name === 'string' && normalizedItem.item_name.trim().length > 0
          ? normalizedItem.item_name
          : '항목',
      quantity: quantity > 0 ? quantity : 1,
      unit_price: unitPrice,
    };
  });
}

/**
 * 영수증 상세 조회 API
 */
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ receiptId: string }> }
): Promise<NextResponse> {
  const { receiptId } = await params;

  try {
    const receiptSql = `
      SELECT
        receipt_id,
        request_id,
        store_name as merchant_name,
        receipt_total_amount as amount,
        ocr_status::text as ocr_status,
        image_url as receipt_image_url,
        receipt_date::text as receipt_date,
        ocr_raw_data,
        created_at::text as submitted_at
      FROM receipt
      WHERE receipt_id = $1
    `;

    const receiptResult = await query<any>(receiptSql, [receiptId]);

    if (receiptResult.rows.length === 0) {
      return NextResponse.json({ message: '영수증 내역을 찾을 수 없습니다.' }, { status: 404 });
    }

    const row = receiptResult.rows[0];

    let employeeInfo = null;
    if (row.request_id) {
      const employeeSql = `
        SELECT
          e.employee_id as employee_id,
          e.name as name,
          d.name as department
        FROM request r
        JOIN employee e ON r.employee_id = e.employee_id
        JOIN department d ON e.department_id = d.department_id
        WHERE r.request_id = $1
      `;

      const employeeResult = await query<any>(employeeSql, [row.request_id]);
      employeeInfo = employeeResult.rows[0] ?? null;
    }

    const ocrRawData =
      row.ocr_raw_data && typeof row.ocr_raw_data === 'object' ? row.ocr_raw_data : null;

    const normalizedStatus = ['PENDING', 'APPROVED', 'REJECTED', 'FAILED', 'SUCCESS'].includes(
      row.ocr_status
    )
      ? row.ocr_status
      : 'PENDING';

    const aiData = ocrRawData?.ai_data || {};
    const logData = ocrRawData?.log_data || {};
    const amount = toSafeNumber(row.amount);
    const items = Array.isArray(logData?.items) ? logData.items : [];
    const rawText = typeof logData?.raw_text === 'string' ? logData.raw_text : undefined;

    const ocrMerchant =
      typeof row.merchant_name === 'string' && row.merchant_name.length > 0
        ? row.merchant_name
        : typeof aiData?.merchant_name === 'string'
          ? aiData.merchant_name
          : null;
    const ocrDate =
      typeof row.receipt_date === 'string' && row.receipt_date.length > 0
        ? row.receipt_date
        : typeof aiData?.access_date === 'string'
          ? aiData.access_date
          : null;
    const ocrTotal =
      typeof row.amount === 'number'
        ? row.amount
        : typeof aiData?.receipt_total_amount === 'number'
          ? aiData.receipt_total_amount
          : null;

    const detailData: ReceiptDetail = {
      receipt_id: Number(row.receipt_id),
      transaction_id: row.request_id ? Number(row.request_id) : 0,
      employee: {
        employee_id: employeeInfo?.employee_id ? Number(employeeInfo.employee_id) : 0,
        name: employeeInfo?.name ?? '미확인',
        department: employeeInfo?.department ?? '미지정',
      },
      merchant_name: row.merchant_name ?? '',
      amount,
      receipt_status: normalizedStatus,
      receipt_image_url: await generateGetPresignedUrl(row.receipt_image_url),
      ocr_result:
        ocrMerchant && ocrDate && ocrTotal !== null
          ? {
              merchant: ocrMerchant,
              date: ocrDate,
              total: ocrTotal,
            }
          : null,
      items: normalizeReceiptItems(items, amount),
      raw_text: rawText,
      submitted_at: row.submitted_at,
    };

    const response: ReceiptDetailResponse = {
      message: '영수증 상세 조회에 성공했습니다.',
      data: detailData,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('영수증 상세 조회 중 Database error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
