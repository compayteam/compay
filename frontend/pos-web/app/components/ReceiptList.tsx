"use client";

import type { ReceiptExample } from "../types/pos";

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

type ReceiptListProps = {
  receipts: ReceiptExample[];
  selectedId: string | null;
  onSelect: (receiptId: string) => void;
};

export function ReceiptList({ receipts, selectedId, onSelect }: ReceiptListProps) {
  return (
    <div className="grid gap-2">
      {receipts.map((receipt) => {
        const isActive = receipt.id === selectedId;
        const total = calcTotal(receipt);

        return (
          <button
            key={receipt.id}
            type="button"
            className={`list-card ${isActive ? "list-card-active" : ""}`}
            onClick={() => onSelect(receipt.id)}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted">{formatDateTime(receipt.datetime)}</span>
              <span className="text-base font-semibold text-ink">
                {total.toLocaleString("ko-KR")}원
              </span>
            </div>
            <p className="mt-2 text-sm text-muted">
              {receipt.items.map((item) => item.name).join(", ")}
            </p>
          </button>
        );
      })}
    </div>
  );
}
