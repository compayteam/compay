import { NextRequest, NextResponse } from 'next/server';
import { getDepartmentPolicies } from '@/services/department-policy.service';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ departmentId: string }> }
) {
  const { departmentId } = await params;
  try {
    const data = await getDepartmentPolicies(departmentId);
    return NextResponse.json({ message: '부서별 한도 조회에 성공했습니다.', data });
  } catch (error) {
    console.error('Policy fetch error:', error);
    return NextResponse.json({ message: '조회에 실패했습니다.' }, { status: 500 });
  }
}
