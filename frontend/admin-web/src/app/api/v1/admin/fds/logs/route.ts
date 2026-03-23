import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import { FdsLogItem, FdsLogListResponse } from '@/features/fds-log-management/model/types';

/**
 * 관리자용 이상 결제 로그(FDS) 조회 API
 * 직접 DB를 쿼리하여 프론트엔드 타입에 맞게 데이터를 매핑 및 반환합니다.
 * @param {NextRequest} req 요청 객체
 * @returns {Promise<NextResponse>} 이상 결제 로그 목록 응답
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);

  // 1. 쿼리 파라미터 파싱
  const page: number = parseInt(searchParams.get('page') || '0', 10);
  const size: number = parseInt(searchParams.get('size') || '20', 10);
  const employeeId: string | null = searchParams.get('employeeId');
  const severity: string | null = searchParams.get('severity');
  const detectionType: string | null = searchParams.get('detectionType');
  const reviewStatus: string | null = searchParams.get('reviewStatus');
  const from: string | null = searchParams.get('from');
  const to: string | null = searchParams.get('to');

  const offset = page * size;

  try {
    // 2. 기본 SQL 쿼리 구성 (조인)
    // fds_log 테이블에는 위험도 수치(risk_score)가 없으므로 severity를 기반으로 가상의 점수를 매핑합니다.
    let sql = `
      SELECT 
        f.fds_log_id::integer,
        f.transaction_id::integer,
        json_build_object(
          'employee_id', e.employee_id::integer,
          'name', e.name,
          'department', d.name
        ) as employee,
        m.name as merchant_name,
        f.amount::integer,
        f.detection_type::text as detection_type,
        f.severity::text as severity,
        CASE f.severity
            WHEN 'LOW' THEN 25
            WHEN 'MEDIUM' THEN 50
            WHEN 'HIGH' THEN 75
            WHEN 'CRITICAL' THEN 99
            ELSE 0
        END::integer as risk_score,
        f.created_at::text as detected_at,
        CASE 
          WHEN f.is_reviewed THEN 'REVIEWED' 
          ELSE 'PENDING' 
        END as review_status
      FROM fds_log f
      LEFT JOIN transaction t ON f.transaction_id = t.transaction_id
      LEFT JOIN request r ON t.request_id = r.request_id
      LEFT JOIN merchant m ON r.merchant_id = m.merchant_id
      JOIN employee e ON f.employee_id = e.employee_id
      JOIN department d ON e.department_id = d.department_id
      WHERE 1=1
    `;

    const queryParams: any[] = [];
    let paramIndex = 1;

    // 3. 동적 필터 적용 구문 추가
    if (employeeId) {
      sql += ` AND f.employee_id = $${paramIndex++}`;
      queryParams.push(parseInt(employeeId, 10));
    }
    
    // 심각도(severity) 필터
    if (severity) {
      sql += ` AND f.severity = $${paramIndex++}::fds_severity`;
      queryParams.push(severity);
    }

    // 탐지 유형(detection_type) 필터
    if (detectionType) {
      sql += ` AND f.detection_type = $${paramIndex++}::fds_detection_type`;
      queryParams.push(detectionType);
    }
    
    // 리뷰 상태(reviewStatus) 필터
    // 프론트엔드의 'REVIEWED' | 'PENDING'을 DB의 is_reviewed(BOOLEAN)로 변환
    if (reviewStatus) {
      if (reviewStatus === 'REVIEWED') {
        sql += ` AND f.is_reviewed = true`;
      } else if (reviewStatus === 'PENDING') {
        sql += ` AND f.is_reviewed = false`;
      } else if (reviewStatus === 'FALSE_POSITIVE') {
        // FALSE_POSITIVE의 경우 DB에 직접적인 매핑이 없으므로 리뷰된 것으로 간주하거나 특정 조건 처리 필요.
        // 현재 스키마 상에서는 is_reviewed = true 로 처리 (또는 무시)
        sql += ` AND f.is_reviewed = true`;
      }
    }
    
    // 날짜 시작 범위
    if (from) {
      sql += ` AND f.created_at >= $${paramIndex++}::timestamp`;
      queryParams.push(from);
    }
    
    // 날짜 종료 범위 (해당일의 23:59:59 포함)
    if (to) {
      sql += ` AND f.created_at <= ($${paramIndex++}::timestamp + interval '1 day' - interval '1 second')`;
      queryParams.push(to);
    }

    // 4. 전체 데이터 수 조회 (페이징용)
    const countSql = `SELECT COUNT(*) FROM (${sql}) as subquery`;
    const countRes = await query<{ count: string }>(countSql, queryParams);
    const totalElements = parseInt(countRes.rows[0].count, 10);

    // 5. 정렬 및 페이징 적용 (최근 탐지일 역순 정렬을 기본으로 사용)
    sql += ` ORDER BY f.created_at DESC, f.fds_log_id DESC LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
    queryParams.push(size, offset);

    // 6. 쿼리 실행
    const result = await query<FdsLogItem>(sql, queryParams);

    // 7. 클라이언트가 기대하는 응답 포맷으로 조합
    const response: FdsLogListResponse = {
      message: '이상 결제 로그 조회에 성공했습니다.',
      data: {
        content: result.rows,
        page: page,
        size: size,
        total_elements: totalElements,
      },
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('이상 결제 로그 조회 중 Database error:', error);
    return NextResponse.json(
      { message: '데이터베이스 조회 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
