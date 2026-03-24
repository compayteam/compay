"use client";

import type { Merchant, ReceiptExample } from "../types/pos";

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function calcTotal(receipt: ReceiptExample) {
  return receipt.items.reduce((sum, item) => sum + item.price, 0);
}

type ReceiptModalProps = {
  open: boolean;
  merchant: Merchant | null;
  receipt: ReceiptExample | null;
  onClose: () => void;
};

export function ReceiptModal({ open, merchant, receipt, onClose }: ReceiptModalProps) {
  if (!open || !merchant || !receipt) {
    return null;
  }

  const total = calcTotal(receipt);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-ink">영수증</h2>
          <button type="button" className="ghost-btn" onClick={onClose}>
            닫기
          </button>
        </div>
        <div className="receipt-paper">
          <div className="receipt-header">
            <h3 className="text-lg font-semibold">{merchant.name}</h3>
            <p className="text-sm">{merchant.address}</p>
            <p className="text-sm">사장님: {merchant.ownerName}</p>
            <p className="text-sm">거래시간: {formatDateTime(receipt.datetime)}</p>
          </div>
          <div className="receipt-body">
            {receipt.items.map((item) => (
              <div key={item.name} className="receipt-line">
                <span>{item.name}</span>
                <span>{item.price.toLocaleString("ko-KR")}원</span>
              </div>
            ))}
          </div>
          <div className="receipt-total">
            <span>합계</span>
            <strong>{total.toLocaleString("ko-KR")}원</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
