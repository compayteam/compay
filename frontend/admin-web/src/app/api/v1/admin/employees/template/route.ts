import { NextResponse } from 'next/server';

/**
 * 사원 대량 등록을 위한 CSV 템플릿 다운로드 API
 * Excel에서의 한글 깨짐 방지를 위해 UTF-8 BOM을 추가합니다.
 * @returns {NextResponse} CSV 파일 응답
 */
export async function GET() {
  // CSV 헤더 정의
  const headers = ['companyId', 'departmentId', 'loginId', 'password', 'name', 'email', 'position'];
  const csvContent = headers.join(',') + '\n';

  // UTF-8 BOM (Byte Order Mark) 추가 - Excel에서 한글 인식 필수
  const bom = Buffer.from([0xEF, 0xBB, 0xBF]);
  const content = Buffer.concat([bom, Buffer.from(csvContent, 'utf-8')]);

  // 응답 반환
  return new NextResponse(content, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename=employee_template.csv',
    },
  });
}
