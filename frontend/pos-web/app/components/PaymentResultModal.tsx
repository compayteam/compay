"use client";

import type { PaymentState } from "../types/pos";

type PaymentResultModalProps = {
  state: PaymentState;
  onClose: () => void;
};

export function PaymentResultModal({ state, onClose }: PaymentResultModalProps) {
  if (state.status !== "success" && state.status !== "error") {
    return null;
  }

  const isSuccess = state.status === "success";

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="flex items-center justify-between border-b pb-4 mb-4">
          <h2 className={`text-xl font-bold ${isSuccess ? "text-primary" : "text-danger"}`}>
            {isSuccess ? "결제 완료" : "결제 실패"}
          </h2>
          <button type="button" className="ghost-btn" onClick={onClose}>
            닫기
          </button>
        </div>

        <div className="grid gap-6 py-4">
          <div className="text-center">
            {isSuccess ? (
              <div className="mb-4 text-primary">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="mt-2 text-lg font-semibold">정상적으로 결제되었습니다.</p>
              </div>
            ) : (
              <div className="mb-4 text-danger">
                <svg
                  className="w-16 h-16 mx-auto"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="mt-2 text-lg font-semibold">결제에 실패했습니다.</p>
              </div>
            )}
          </div>

          <div className="bg-surface p-4 rounded-xl border border-divider">
            {isSuccess ? (
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted">거래번호</span>
                  <span className="text-sm font-mono text-ink">{state.transactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted">FDS 검 탐지 여부</span>
                  <span
                    className={`text-sm font-semibold ${
                      state.isFdsFlagged ? "text-danger" : "text-primary"
                    }`}
                  >
                    {state.isFdsFlagged ? "탐지됨 (이상 거래)" : "정상"}
                  </span>
                </div>
              </div>
            ) : (
              <div className="grid gap-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted">오류 메시지</span>
                  <span className="text-sm text-danger font-medium">{state.message}</span>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6">
          <button
            type="button"
            className={`w-full py-3 rounded-xl font-bold transition-all ${
              isSuccess ? "bg-primary text-white hover:bg-opacity-90" : "bg-danger text-white hover:bg-opacity-90"
            }`}
            onClick={onClose}
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}
