"use client";

import type { PaymentState } from "../types/pos";

type PaymentStatusProps = {
  state: PaymentState;
};

export function PaymentStatus({ state }: PaymentStatusProps) {
  if (state.status === "idle") {
    return (
      <div className="panel">
        <p className="text-sm text-muted">결제 상태</p>
        <p className="text-base text-ink">QR 스캔을 시작해주세요.</p>
      </div>
    );
  }

  if (state.status === "loading") {
    return (
      <div className="panel">
        <p className="text-sm text-muted">결제 진행 중</p>
        <p className="text-base text-ink">QR {state.qrId} 결제를 처리하고 있습니다.</p>
      </div>
    );
  }

  if (state.status === "error") {
    return (
      <div className="panel">
        <p className="text-sm text-muted">결제 실패</p>
        <p className="text-base text-danger">{state.message}</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <p className="text-sm text-muted">결제 완료</p>
      <p className="text-base text-ink">거래번호: {state.transactionId}</p>
      <p className="text-sm text-muted">
        FDS 플래그: {state.isFdsFlagged ? "감지" : "정상"}
      </p>
    </div>
  );
}
