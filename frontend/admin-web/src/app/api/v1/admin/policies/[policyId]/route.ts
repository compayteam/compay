import { NextRequest, NextResponse } from 'next/server';
import { updateDepartmentPolicy } from '@/services/department-policy.service';

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ policyId: string }> }
) {
  const { policyId } = await params;
  try {
    const body = await req.json();
    const dailyLimit = Number(body.dailyLimit);
    if (isNaN(dailyLimit) || dailyLimit < 0) {
      return NextResponse.json({ message: '유효하지 않은 한도 값입니다.' }, { status: 400 });
    }
    const data = await updateDepartmentPolicy(policyId, dailyLimit);
    return NextResponse.json({ message: '한도가 성공적으로 수정되었습니다.', data });
  } catch (error) {
    console.error('Policy update error:', error);
    return NextResponse.json({ message: '수정에 실패했습니다.' }, { status: 500 });
  }
}
