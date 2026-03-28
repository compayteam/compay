import { NextRequest, NextResponse } from 'next/server';
import { getSettlementS3Path } from '@/services/settlement.service';
import { generatePresignedUrl } from '@/shared/lib/s3';

export async function GET(req: NextRequest): Promise<NextResponse> {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get('date');

  if (!date) {
    return NextResponse.json({ message: '날짜 정보가 필요합니다.' }, { status: 400 });
  }

  try {
    const bucket = process.env.S3_BUCKET_NAME || '';
    const key = getSettlementS3Path(date);

    const downloadUrl = await generatePresignedUrl(bucket, key);

    return NextResponse.json({
      message: '다운로드 URL 생성에 성공했습니다.',
      downloadUrl,
    });
  } catch (error) {
    console.error('Manual download API error:', error);
    return NextResponse.json(
      { message: '다운로드 링크 생성 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
