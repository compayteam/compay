import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import * as xlsx from 'xlsx';

/**
 * 관리자용 영수증 내역 내보내기 API
 * 검색된 내역을 엑셀(.xlsx) 또는 CSV(.csv) 포맷으로 다운로드
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);

  const employeeId: string | null = searchParams.get('employeeId');
  const status: string | null = searchParams.get('status');
  const from: string | null = searchParams.get('from');
  const to: string | null = searchParams.get('to');
  const format: string = searchParams.get('format') || 'excel';

  try {
    // 1. 기본 SQL 쿼리 구성 (조인 및 집계)
    // 리스트 조회와 동일하게 영수증(receipt) 단위로 그룹화합니다.
    let sql = `
      SELECT 
        rc.receipt_id::integer,
        json_build_object(
          'employee_id', e.employee_id::integer,
          'name', e.name,
          'department', d.name
        ) as employee,
        m.name as merchant_name,
        COALESCE(SUM(t.amount), 0)::integer as amount,
        CASE 
          WHEN count(t.transaction_id) > 1 THEN 'COMPOSITE'
          ELSE MAX(t.status::text)
        END as receipt_status,
        count(t.transaction_id)::integer as transaction_count,
        rc.created_at::text as submitted_at
      FROM receipt rc
      JOIN request r ON rc.request_id = r.request_id
      LEFT JOIN transaction t ON r.request_id = t.request_id
      JOIN employee e ON r.employee_id = e.employee_id
      JOIN department d ON e.department_id = d.department_id
      JOIN merchant m ON r.merchant_id = m.merchant_id
      WHERE 1=1
    `;

    const queryParams: any[] = [];
    let paramIndex = 1;

    if (employeeId) {
      sql += ` AND e.employee_id = $${paramIndex++}`;
      queryParams.push(parseInt(employeeId, 10));
    }
    
    if (status) {
      sql += ` AND t.status = $${paramIndex++}::transaction_status`;
      queryParams.push(status);
    }
    
    // 날짜 필터 적용 (from/to가 있을 때만)
    if (from) {
      sql += ` AND rc.created_at >= $${paramIndex++}::timestamp`;
      queryParams.push(from);
    }

    if (to) {
      sql += ` AND rc.created_at <= ($${paramIndex++}::timestamp + interval '1 day' - interval '1 second')`;
      queryParams.push(to);
    }

    // 그룹화 적용
    sql += ` GROUP BY rc.receipt_id, e.employee_id, e.name, d.name, m.name, rc.image_url, rc.created_at`;
    
    // 정렬 (최신순)
    sql += ` ORDER BY rc.created_at DESC, rc.receipt_id DESC`;
    // 페이징 없이 최대 50000건 제한
    sql += ` LIMIT 50000`;

    // 2. 데이터 조회
    const result = await query<any>(sql, queryParams);

    // 3. 엑셀 워크시트 데이터 매핑
    // 한국어 헤더 적용
    const excelData = result.rows.map(row => ({
      '영수증 ID': row.receipt_id,
      '신청 직원': row.employee.name,
      '부서': row.employee.department,
      '가맹점': row.merchant_name,
      '총 결제 금액': row.amount,
      '결제 건수': row.transaction_count,
      '상태': row.receipt_status === 'COMPOSITE' ? '복합 결제' : 
              row.receipt_status === 'APPROVED' ? '승인완료' : 
              row.receipt_status === 'REJECTED' ? '반려' : '대기중',
      '제출 일시': row.submitted_at ? row.submitted_at.substring(0, 16) : ''
    }));

    // 4. XLSX 라이브러리를 활용한 버퍼 생성
    const worksheet = xlsx.utils.json_to_sheet(excelData);
    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, worksheet, '영수증_내역');

    const downloadFormat = format === 'csv' ? 'csv' : 'xlsx';
    
    // 버퍼 생성 (CSV는 BOM 포함으로 한글 깨짐 방지)
    const buffer = downloadFormat === 'csv'
      ? Buffer.from(`\ufeff${xlsx.write(workbook, { bookType: 'csv', type: 'string' })}`, 'utf8')
      : xlsx.write(workbook, { bookType: downloadFormat, type: 'buffer' });

    // 5. 다운로드 헤더 및 응답 반환
    const contentType = format === 'csv' 
      ? 'text/csv; charset=utf-8' 
      : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';

    const downloadFrom = from || 'all';
    const downloadTo = to || 'all';
    const filename = `receipts_${downloadFrom}_${downloadTo}.${downloadFormat}`;

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': `attachment; filename="${filename}"`,
      },
    });

  } catch (error) {
    console.error('영수증 내보내기 처리 중 Database error:', error);
    return NextResponse.json(
      { message: '파일 생성 중 서버 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
