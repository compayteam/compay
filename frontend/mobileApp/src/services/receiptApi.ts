// src/services/receiptApi.ts
// axiosInstance의 baseURL = "ip주소/api/v2"

import axiosInstance from '../api/axiosInstance';
import { Image } from 'react-native-compressor';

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
  requestId: string,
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
  requestId: string,
  imageUrl: string,
  ocrData: OcrResult
): Promise<string> {
  const response = await axiosInstance.post<{ data: string }>(
    '/receipts',
    {
      requestId: requestId,
      imageUrl: imageUrl,
      storeName: ocrData.store_name,
      receiptTotalAmount: ocrData.receipt_total_amount,
      receiptDate: ocrData.receipt_date,
      ocrRawDataJson: JSON.stringify(ocrData)
    }
  );
  return response.data.data;
}

/**
 * [다운로드용] S3 Presigned URL 발급
 * GET /api/v2/receipts/{requestId}/presigned-url
 */
export async function getPresignedUrlForDownload(
  requestId: string,
): Promise<DownloadUrlResponse> {
  const response = await axiosInstance.get<{ data: DownloadUrlResponse }>(
    `/receipts/${requestId}/presigned-url`,
  );
  return response.data.data;
}

export type OcrResult = {
  store_name?: string;
  receipt_total_amount?: number;
  receipt_date?: string;
  items?: { item_name?: string; unit_price?: number; quantity?: number; price?: number }[];
  [key: string]: unknown;
};

/**
 * OCR 분석 요청
 * POST /api/v2/receipts/ocr  (Spring → FastAPI 중계)
 * ⚠️ AI 처리 시간이 길어 timeout을 60초로 설정 (기본 10초 오버라이드)
 */
export async function extractReceiptOcr(imageUrl: string): Promise<OcrResult> {
  const response = await axiosInstance.post<{ data: OcrResult }>(
    '/receipts/extract',
    { imageUrl: imageUrl },
    { timeout: 60000 }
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
  // 1. 이미지 압축 (원본 비율 유지, 가로세로 최대 1024px, 품질 70%)
  const compressedUri = await Image.compress(fileUri, {
    compressionMethod: 'manual',
    maxWidth: 1024,
    quality: 0.7,
  });

  // 2. S3 업로드 (수정해주신 방식 그대로 적용)
  const s3Response = await fetch(presignedUrl, {
    method: 'PUT',
    headers: { 'Content-Type': mimeType },
    body: {
      uri: compressedUri, // 여기에 압축된 파일 경로를 쏙 넣어줍니다
      type: mimeType,
      name: 'receipt.jpg',
    } as any,
  });

  if (!s3Response.ok) {
    const errText = await s3Response.text();
    throw new Error(`S3 업로드 에러: ${s3Response.status} - ${errText}`);
  }
}
