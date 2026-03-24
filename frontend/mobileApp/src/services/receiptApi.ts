// src/services/receiptApi.ts

// 백엔드 서버 기본 URL
// [TODO: 환경변수 또는 config 파일로 분리 권장]
const BASE_URL = 'http://192.168.0.2:8081'; // 백엔드 서버 내부망 IP

export type PresignedUrlResponse = {
  presigned_url: string;
  image_url: string; // S3에 저장될 객체 URL
};

export type DownloadUrlResponse = {
  download_url: string;
};

// ─────────────────────────────────────────────────
// 공통 JWT 주석 처리 가이드 (추후 적용용)
// ─────────────────────────────────────────────────
/*
// 모든 receipt API 함수 적용 시 아래와 같이 헤더를 추가할 수 있습니다:
import { store } from '../store';
// 또는 import AsyncStorage from '@react-native-async-storage/async-storage';

const getAuthHeaders = async () => {
  // const token = await AsyncStorage.getItem('accessToken');
  const token = store.getState().auth.accessToken;
  return {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json', // 필요시
  };
};
*/

/**
 * [업로드용] S3 Presigned URL 발급
 * GET /api/v2/receipts/presigned-url?requestId={id}&extension={ext}
 */
export async function getPresignedUrlForUpload(
  requestId: number,
  extension: string = 'jpg',
): Promise<PresignedUrlResponse> {
  const query = new URLSearchParams({
    requestId: String(requestId),
    extension,
  });

  // [TODO: JWT 시 헤더 추가 ex) const headers = await getAuthHeaders();]
  const response = await fetch(`${BASE_URL}/api/v2/receipts/presigned-url?${query.toString()}`);

  if (!response.ok) {
    throw new Error(`업로드용 Presigned URL 발급 실패: ${response.status}`);
  }

  const json = await response.json();
  return json.data as PresignedUrlResponse;
}

/**
 * 영수증 정보 DB 저장
 * POST /api/v2/receipts
 */
export async function saveReceiptToDb(
  requestId: number,
  imageUrl: string,
): Promise<number> {
  // [TODO: JWT 시 헤더 추가]
  const response = await fetch(`${BASE_URL}/api/v2/receipts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      // Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({
      request_id: requestId,
      image_url: imageUrl,
    }),
  });

  if (!response.ok) {
    throw new Error(`영수증 저장 실패: ${response.status}`);
  }

  const json = await response.json();
  return json.data as number; // receiptId 반환
}

/**
 * [다운로드용] S3 Presigned URL 발급
 * GET /api/v2/receipts/{requestId}/presigned-url
 */
export async function getPresignedUrlForDownload(
  requestId: number,
): Promise<DownloadUrlResponse> {
  // [TODO: JWT 시 헤더 추가]
  const response = await fetch(`${BASE_URL}/api/v2/receipts/${requestId}/presigned-url`);

  if (!response.ok) {
    throw new Error(`다운로드용 Presigned URL 발급 실패: ${response.status}`);
  }

  const json = await response.json();
  return json.data as DownloadUrlResponse;
}

/**
 * S3에 직접 이미지 업로드 (PUT)
 * @param presignedUrl 백엔드에서 받은 업로드 url
 * @param fileUri 모바일 기기의 로컬 파일 경로 (react-native-image-picker에서 제공하는 uri)
 * @param mimeType 이미지 mime type (예: 'image/jpeg')
 */
export async function uploadImageToS3(
  presignedUrl: string,
  fileUri: string,
  mimeType: string = 'image/jpeg',
): Promise<void> {
  // 로컬 파일 uri를 blob으로 변환
  const response = await fetch(fileUri);
  const blob = await response.blob();

  // S3 Presigned URL은 보통 헤더 없이(혹은 Content-Type만 지정하여) PUT 요청
  const s3Response = await fetch(presignedUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': mimeType,
    },
    body: blob,
  });

  if (!s3Response.ok) {
    const errText = await s3Response.text();
    throw new Error(`S3 업로드 에러: ${s3Response.status} - ${errText}`);
  }
}
