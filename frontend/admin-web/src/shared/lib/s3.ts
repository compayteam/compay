import { S3Client, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'ap-southeast-2',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  },
});

/**
 * DB에 저장된 S3 원본 이미지 URL에서 Object Key를 추출하고, 
 * 임시 접근 가능한 Presigned URL을 생성합니다.
 * 
 * @param imageUrl DB에 저장된 S3 이미지 URL (예: https://bucket.s3.region.amazonaws.com/receipts/...)
 * @returns 5분간 유효한 Presigned URL
 */
export async function generateGetPresignedUrl(imageUrl: string): Promise<string> {
  try {
    if (!imageUrl || !imageUrl.startsWith('https://')) {
      return imageUrl; // URL이 아니면 원본 반환 (placeholder 등)
    }

    const url = new URL(imageUrl);
    const bucketName =
      process.env.S3_BUCKET_NAME ||
      process.env.AWS_S3_BUCKET_NAME ||
      (() => {
        const hostParts = url.hostname.split('.');
        return hostParts.length > 0 && !['s3', 'amazonaws', 'com'].includes(hostParts[0])
          ? hostParts[0]
          : '';
      })();

    if (!bucketName) {
      return imageUrl;
    }
    // 도메인 부분 제거하고 첫 번째 '/' 이후의 문자열을 key로 사용
    let objectKey = url.pathname;
    if (objectKey.startsWith('/')) {
      objectKey = objectKey.substring(1);
    }

    if (!objectKey) {
      return imageUrl;
    }

    const command = new GetObjectCommand({
      Bucket: bucketName,
      Key: objectKey,
    });

    // 만료 시간 5분 (300초)
    const presignedUrl = await getSignedUrl(s3Client, command, { expiresIn: 300 });
    return presignedUrl;
  } catch (error) {
    console.error('Presigned URL 생성 실패:', error);
    return imageUrl; // 실패 시 원래 URL (깨지더라도 반환)
  }
}

/**
 * Bucket명과 Key를 직접 지정하여 Presigned URL을 생성합니다. (정산 파일용)
 * 
 * @param bucket S3 버킷 이름
 * @param key S3 객체 키
 * @returns 1시간(3600초) 유효한 Presigned URL
 */
export async function generatePresignedUrl(bucket: string, key: string): Promise<string> {
  try {
    const command = new GetObjectCommand({
      Bucket: bucket,
      Key: key,
    });
    return await getSignedUrl(s3Client, command, { expiresIn: 3600 });
  } catch (error) {
    console.error('S3 Presigned URL 생성 중 오류 발생:', error);
    throw error;
  }
}
