import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/shared/lib/db';
import crypto from 'crypto';
import iconv from 'iconv-lite';

/**
 * 간단한 CSV 라인 파서 (따옴표 처리 포함)
 */
function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let curValue = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(curValue.trim());
      curValue = '';
    } else {
      curValue += char;
    }
  }
  result.push(curValue.trim());
  return result;
}

/**
 * 사원 대량 등록 (CSV 업로드) API
 * UTF-8과 EUC-KR(CP949) 인코딩을 모두 지원합니다.
 * @param {NextRequest} req multipart/form-data 요청
 * @returns {Promise<NextResponse>} 처리 결과 요약 응답
 */
export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ message: '업로드된 파일이 없습니다.' }, { status: 400 });
    }

    // 파일을 Buffer로 읽어 인코딩 처리
    const buffer = Buffer.from(await file.arrayBuffer());
    
    // 1. UTF-8로 먼저 디코딩 시도
    let text = iconv.decode(buffer, 'utf-8');
    
    // 2. 만약 깨진 문자(Replacement Character, \uFFFD)가 발견되면 EUC-KR(CP949)로 재시도
    // Excel에서 저장한 한국어 CSV는 대부분 EUC-KR 계열임
    if (text.includes('\uFFFD')) {
      text = iconv.decode(buffer, 'euc-kr');
    }

    // 줄바꿈 기준으로 행 분리 (빈 행 제외)
    const rows = text.split(/\r?\n/).filter((row: string) => row.trim() !== '');
    
    if (rows.length <= 1) {
      return NextResponse.json({ message: '업로드된 파일에 데이터가 없습니다.' }, { status: 400 });
    }

    // 헤더 제외한 데이터 행들
    const dataRows = rows.slice(1);
    
    let createdCount = 0;
    let failedCount = 0;
    const failedRows: any[] = [];

    // 현재 사원 배정 ID 시작점 조회
    const maxIdRes = await query('SELECT COALESCE(MAX(employee_id), 0) as max_id FROM employee');
    let currentId = parseInt(maxIdRes.rows[0].max_id, 10);

    for (let i = 0; i < dataRows.length; i++) {
      const rowNum = i + 2; // CSV 파일 상의 실제 행 번호 (1-indexed, header=1)
      const columns = parseCsvLine(dataRows[i]);

      // 1. 컬럼 개수 확인 (7개 필요)
      if (columns.length < 7) {
        failedCount++;
        failedRows.push({ row: rowNum, reason: '데이터 필드 개수가 부족합니다.' });
        continue;
      }

      const [companyId, departmentId, loginId, password, name, email, position] = columns;

      // 2. 필수 값 누락 체크
      if (!companyId || !departmentId || !loginId || !password || !name || !email) {
        failedCount++;
        failedRows.push({ row: rowNum, reason: '필수 항목이 비어있습니다.' });
        continue;
      }

      try {
        // 3. 중복 체크 (Login ID)
        const dupLogin = await query('SELECT 1 FROM employee WHERE login_id = $1', [loginId]);
        if (dupLogin.rows.length > 0) {
          failedCount++;
          failedRows.push({ row: rowNum, reason: '이미 존재하는 사원 ID' });
          continue;
        }

        // 4. 중복 체크 (Email)
        const dupEmail = await query('SELECT 1 FROM employee WHERE email = $1', [email]);
        if (dupEmail.rows.length > 0) {
          failedCount++;
          failedRows.push({ row: rowNum, reason: '이미 존재하는 이메일' });
          continue;
        }

        // 5. 비밀번호 해싱 (SHA256)
        const passwordHash = crypto.createHash('sha256').update(password).digest('hex');

        // 6. 데이터 삽입
        currentId++;
        const insertSql = `
          INSERT INTO employee (
            employee_id, company_id, department_id, login_id, password_hash, name, email, position,
            status, is_first_login, is_blocked, created_at, updated_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'ACTIVE', true, false, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        `;
        
        await query(insertSql, [
          currentId, 
          parseInt(companyId, 10), 
          parseInt(departmentId, 10), 
          loginId, 
          passwordHash, 
          name, 
          email, 
          position
        ]);

        createdCount++;
      } catch (err: any) {
        console.error(`Row ${rowNum} upload error:`, err);
        failedCount++;
        failedRows.push({ row: rowNum, reason: '데이터 처리 중 오류 발생' });
      }
    }

    return NextResponse.json({
      message: '사원 계정 생성이 완료되었습니다.',
      data: {
        created_count: createdCount,
        failed_count: failedCount,
        failed_rows: failedRows
      }
    });

  } catch (error) {
    console.error('Bulk upload handler error:', error);
    return NextResponse.json(
      { message: '파일 처리 중에 서버 오류가 발생했습니다.', data: null },
      { status: 500 }
    );
  }
}
