import { NextRequest, NextResponse } from 'next/server';
import { getSettlementRunById, getSettlementS3Path, getRunTargetDate } from '@/services/settlement.service';
import { generatePresignedUrl } from '@/shared/lib/s3';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ runId: string }> }
): Promise<NextResponse> {
  const { runId } = await params;

  try {
    const run = await getSettlementRunById(runId);

    if (!run) {
      return NextResponse.json(
        { message: '정산 실행 정보를 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    const targetDate = getRunTargetDate(run);

    if (run.status !== 'SUCCESS') {
      return NextResponse.json(
        { message: '성공한 정산 작업의 파일만 다운로드할 수 있습니다.' },
        { status: 400 }
      );
    }

    const bucket = process.env.S3_BUCKET_NAME || '';
    const key = getSettlementS3Path(targetDate);

    const downloadUrl = await generatePresignedUrl(bucket, key);

    return NextResponse.json({
      message: '다운로드 URL 생성에 성공했습니다.',
      downloadUrl,
    });
  } catch (error) {
    console.error('Settlement download API error:', error);
    return NextResponse.json(
      { message: '다운로드 링크 생성 중 오류가 발생했습니다.', error: String(error) },
      { status: 500 }
    );
  }
}
