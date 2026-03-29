/**
 * 카드 관련 API 서비스
 * axiosInstance의 baseURL = "ip주소/api/v2"
 */

import axiosInstance from '../api/axiosInstance';

// ─────────────────────────────────────────────────
// 타입 정의
// ─────────────────────────────────────────────────

export type CardRegisterRequest = {
  cardNumber: string;       // 16자리 (하이픈 제외)
  expiry: string;           // MM/YY 형식
  cvc: string;              // 3자리
  password: string;         // 비밀번호 앞 2자리
  isAutoPaymentConsented: boolean; // 자동결제 동의 여부
};

export type CardRegisterResponse = {
  cardId: string;
  cardNumber: string;       // 마스킹된 번호 (예: ****-****-****-1234)
  expiry: string;
  isAutoPaymentConsented: boolean;
};

// ─────────────────────────────────────────────────
// 개인 카드 등록
// POST /api/v2/cards/personal
// ─────────────────────────────────────────────────

export async function registerPersonalCard(
  data: CardRegisterRequest,
): Promise<CardRegisterResponse> {
  const payload = {
    ...data,
    cardNumber: data.cardNumber.replace(/-/g, ''),
    expiryDate: data.expiry,
  };

  const response = await axiosInstance.post<{ data: CardRegisterResponse }>(
    '/cards/personal',
    payload,
  );

  return response.data.data;
}

// ─────────────────────────────────────────────────
// 개인 카드 목록 조회
// GET /api/v2/cards/personal
// ─────────────────────────────────────────────────

export type CardInfo = {
  cardId: number;
  cardName: string;
  maskedCardNumber: string;
  isActive: boolean;
  createdAt: string;
};

export type CardListResponse = {
  cards: CardInfo[];
  totalCount: number;
};

export async function getPersonalCards(): Promise<CardListResponse> {
  const response = await axiosInstance.get<{ data: CardListResponse }>(
    '/cards/personal',
  );
  return response.data.data;
}
