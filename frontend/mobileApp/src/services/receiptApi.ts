// src/services/receiptApi.ts
// axiosInstance의 baseURL = "ip주소/api/v2"

import axiosInstance from '../api/axiosInstance';

export type PresignedUrlResponse = {
  presigned_url: string;
  image_url: string; // S3에 저장될 객체 URL
};

export type DownloadUrlResponse = {
  download_url: string;
};

/**
 * [업로드용] S3 Presigned URL 발급
 * GET /api/v2/receipts/presigned-url?requestId={id}&extension={ext}
 */
export async function getPresignedUrlForUpload(
  requestId: number,
  extension: string = 'jpg',
): Promise<PresignedUrlResponse> {
  const response = await axiosInstance.get<{ data: PresignedUrlResponse }>(
    '/receipts/presigned-url',
    { params: { requestId, extension } },
  );
  return response.data.data;
}

/**
 * 영수증 정보 DB 저장
 * POST /api/v2/receipts
 */
export async function saveReceiptToDb(
  requestId: number,
  imageUrl: string,
): Promise<number> {
  const response = await axiosInstance.post<{ data: number }>(
    '/receipts',
    { request_id: requestId, image_url: imageUrl },
  );
  return response.data.data; // receiptId 반환
}

/**
 * [다운로드용] S3 Presigned URL 발급
 * GET /api/v2/receipts/{requestId}/presigned-url
 */
export async function getPresignedUrlForDownload(
  requestId: number,
): Promise<DownloadUrlResponse> {
  const response = await axiosInstance.get<{ data: DownloadUrlResponse }>(
    `/receipts/${requestId}/presigned-url`,
  );
  return response.data.data;
}

/**
 * S3에 직접 이미지 업로드 (PUT)
 * S3 Presigned URL은 외부 URL이므로 axiosInstance 대신 기본 fetch 사용
 */
export async function uploadImageToS3(
  presignedUrl: string,
  fileUri: string,
  mimeType: string = 'image/jpeg',
): Promise<void> {
  const response = await fetch(fileUri);
  const blob = await response.blob();

  const s3Response = await fetch(presignedUrl, {
    method: 'PUT',
    headers: { 'Content-Type': mimeType },
    body: blob,
  });

  if (!s3Response.ok) {
    const errText = await s3Response.text();
    throw new Error(`S3 업로드 에러: ${s3Response.status} - ${errText}`);
  }
}
