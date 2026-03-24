"use client";

import type { Merchant } from "../types/pos";

type MerchantListProps = {
  merchants: Merchant[];
  selectedId: number | null;
  onSelect: (merchantId: number) => void;
};

export function MerchantList({ merchants, selectedId, onSelect }: MerchantListProps) {
  return (
    <div className="grid gap-3">
      {merchants.map((merchant) => {
        const isActive = merchant.id === selectedId;

        return (
          <button
            key={merchant.id}
            type="button"
            className={`list-card ${isActive ? "list-card-active" : ""}`}
            onClick={() => onSelect(merchant.id)}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm text-muted">가맹점</p>
                <h3 className="text-lg font-semibold text-ink">{merchant.name}</h3>
              </div>
              <span className="badge">MCC {merchant.mccCode}</span>
            </div>
            <p className="mt-2 text-sm text-muted">{merchant.address}</p>
            <p className="mt-1 text-sm text-muted">사장님: {merchant.ownerName}</p>
          </button>
        );
      })}
    </div>
  );
}
