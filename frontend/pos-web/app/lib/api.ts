import type { PaymentRequest, PaymentResponse } from "../types/pos";

export async function requestQrPayment(payload: PaymentRequest): Promise<PaymentResponse> {
  const response = await fetch("/pos/api/v2/pos/payments/qr", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "결제 요청에 실패했습니다.");
  }

  return (await response.json()) as PaymentResponse;
}
