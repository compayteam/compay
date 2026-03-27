import { NextRequest, NextResponse } from 'next/server';
import { createDepartmentPolicy, getPolicyCategories } from '@/services/department-policy.service';

export async function GET(): Promise<NextResponse> {
  try {
    const data = await getPolicyCategories();
    return NextResponse.json({ message: '카테고리 목록 조회에 성공했습니다.', data });
  } catch (error) {
    console.error('Policy category fetch error:', error);
    return NextResponse.json({ message: '카테고리 목록 조회에 실패했습니다.' }, { status: 500 });
  }
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = await req.json();
    const departmentId = String(body.departmentId ?? '');
    const categoryId = String(body.categoryId ?? '');
    const dailyLimit = Number(body.dailyLimit);

    if (!departmentId || !categoryId || Number.isNaN(dailyLimit) || dailyLimit < 0) {
      return NextResponse.json({ message: '유효하지 않은 정책 생성 요청입니다.' }, { status: 400 });
    }

    const data = await createDepartmentPolicy(departmentId, categoryId, dailyLimit);
    return NextResponse.json({ message: '정책이 성공적으로 추가되었습니다.', data }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : '정책 생성에 실패했습니다.';
    const status = message.includes('already exists') ? 409 : 500;
    console.error('Policy create error:', error);
    return NextResponse.json({ message }, { status });
  }
}
