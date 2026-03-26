"use client";

import { useMemo, useState } from "react";
import { MerchantList } from "./components/MerchantList";
import { PaymentStatus } from "./components/PaymentStatus";
import { PaymentResultModal } from "./components/PaymentResultModal";
import { QrScanner } from "./components/QrScanner";
import { ReceiptList } from "./components/ReceiptList";
import { ReceiptModal } from "./components/ReceiptModal";
import { merchants } from "./data/merchants";
import { requestQrPayment } from "./lib/api";
import type {
  Merchant,
  MerchantCategory,
  PaymentState,
  ReceiptExample,
} from "./types/pos";

function calcTotal(receipt: ReceiptExample) {
  return receipt.items.reduce((sum, item) => sum + item.price, 0);
}

export default function Home() {
  const [category, setCategory] = useState<MerchantCategory>("FDS");
  const [selectedMerchantId, setSelectedMerchantId] = useState<number | null>(null);
  const [selectedReceiptId, setSelectedReceiptId] = useState<string | null>(null);
  const [paymentState, setPaymentState] = useState<PaymentState>({ status: "idle" });
  const [lastQrId, setLastQrId] = useState<string | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);

  const filteredMerchants = useMemo(
    () => merchants.filter((merchant) => merchant.category === category),
    [category]
  );

  const selectedMerchant = useMemo<Merchant | null>(() => {
    return filteredMerchants.find((merchant) => merchant.id === selectedMerchantId) ?? null;
  }, [filteredMerchants, selectedMerchantId]);

  const selectedReceipt = useMemo<ReceiptExample | null>(() => {
    if (!selectedMerchant || !selectedReceiptId) {
      return null;
    }

    return selectedMerchant.receipts.find((receipt) => receipt.id === selectedReceiptId) ?? null;
  }, [selectedMerchant, selectedReceiptId]);

  const handleCategoryChange = (nextCategory: MerchantCategory) => {
    setCategory(nextCategory);
    setSelectedMerchantId(null);
    setSelectedReceiptId(null);
    setPaymentState({ status: "idle" });
    setLastQrId(null);
  };

  const handleMerchantSelect = (merchantId: number) => {
    setSelectedMerchantId(merchantId);
    const merchant = filteredMerchants.find((item) => item.id === merchantId);
    setSelectedReceiptId(merchant?.receipts[0]?.id ?? null);
    setPaymentState({ status: "idle" });
    setLastQrId(null);
  };

  const handleReceiptSelect = (receiptId: string) => {
    setSelectedReceiptId(receiptId);
  };

  const handleScan = async (qrId: string) => {
    if (!selectedMerchant || !selectedReceipt) {
      setPaymentState({ status: "error", qrId, message: "가맹점과 내역을 선택해주세요." });
      return;
    }

    setLastQrId(qrId);
    setPaymentState({ status: "loading", qrId });

    try {
      const response = await requestQrPayment({
        qrId,
        merchantId: selectedMerchant.id,
        amount: calcTotal(selectedReceipt),
        mccCode: selectedMerchant.mccCode,
      });

      setPaymentState({
        status: "success",
        qrId,
        transactionId: response.data.transactionId,
        isFdsFlagged: response.data.isFdsFlagged,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "결제 요청에 실패했습니다.";
      setPaymentState({ status: "error", qrId, message });
    }
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">POS QR 결제</h1>
          <p className="app-subtitle">가맹점 선택 → 내역 확인 → QR 스캔 → 결제 → 영수증</p>
        </div>
        <div className="badge">모바일/태블릿 전용</div>
      </header>

      <div className="panel">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-muted">가맹점 분류</p>
            <h2 className="text-lg font-semibold text-ink">결제 유형을 선택하세요</h2>
          </div>
          <div className="tab-group">
            <button
              type="button"
              className={`tab ${category === "FDS" ? "tab-active" : ""}`}
              onClick={() => handleCategoryChange("FDS")}
              onPointerUp={() => handleCategoryChange("FDS")}
            >
              FDS 대상
            </button>
            <button
              type="button"
              className={`tab ${category === "NORMAL" ? "tab-active" : ""}`}
              onClick={() => handleCategoryChange("NORMAL")}
              onPointerUp={() => handleCategoryChange("NORMAL")}
            >
              일반 식대
            </button>
          </div>
        </div>
      </div>

      <section className="layout-grid">
        <div className="panel">
          <div className="panel-header">
            <div>
              <p className="text-sm text-muted">가맹점 목록</p>
              <h2 className="text-lg font-semibold text-ink">결제할 가맹점을 고르세요</h2>
            </div>
            <span className="badge">{filteredMerchants.length}개</span>
          </div>
          <MerchantList
            merchants={filteredMerchants}
            selectedId={selectedMerchantId}
            onSelect={handleMerchantSelect}
          />
        </div>

        <div className="layout-right">
          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="text-sm text-muted">내역 확인</p>
                <h2 className="text-lg font-semibold text-ink">거래 내역을 선택하세요</h2>
              </div>
              <button
                type="button"
                className="primary-btn"
                disabled={!selectedMerchant || !selectedReceipt}
                onClick={() => setIsReceiptOpen(true)}
              >
                영수증 보기
              </button>
            </div>
            {selectedMerchant ? (
              <div className="grid gap-4">
                <div>
                  <p className="text-sm text-muted">선택 가맹점</p>
                  <p className="text-base font-semibold text-ink">{selectedMerchant.name}</p>
                  <p className="text-sm text-muted">{selectedMerchant.address}</p>
                </div>
                <ReceiptList
                  receipts={selectedMerchant.receipts}
                  selectedId={selectedReceiptId}
                  onSelect={handleReceiptSelect}
                />
                {selectedReceipt && (
                  <div className="list-card">
                    <p className="text-sm text-muted">선택 내역 합계</p>
                    <p className="text-lg font-semibold text-ink">
                      {calcTotal(selectedReceipt).toLocaleString("ko-KR")}원
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-muted">가맹점을 먼저 선택해주세요.</p>
            )}
          </div>

          <div className="grid gap-4">
            <QrScanner onScan={handleScan} />
            <PaymentStatus state={paymentState} />
            {lastQrId && (
              <div className="panel">
                <p className="text-sm text-muted">최근 스캔</p>
                <p className="text-base text-ink">{lastQrId}</p>
              </div>
            )}

            <div className="panel bg-surface/50 border-dashed">
              <p className="text-xs font-semibold text-muted mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                개발용 팝업 테스트
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className="ghost-btn text-xs py-2 bg-white"
                  onClick={() =>
                    setPaymentState({
                      status: "success",
                      qrId: "TEST-QR-NORMAL",
                      transactionId: "TX-NORMAL-12345",
                      isFdsFlagged: false,
                    })
                  }
                >
                  성공 (정상)
                </button>
                <button
                  type="button"
                  className="ghost-btn text-xs py-2 bg-white text-danger border-danger/30 hover:bg-danger/5"
                  onClick={() =>
                    setPaymentState({
                      status: "success",
                      qrId: "TEST-QR-FDS",
                      transactionId: "TX-FDS-67890",
                      isFdsFlagged: true,
                    })
                  }
                >
                  성공 (FDS)
                </button>
                <button
                  type="button"
                  className="ghost-btn text-xs py-2 col-span-2 bg-white"
                  onClick={() =>
                    setPaymentState({
                      status: "error",
                      qrId: "TEST-QR-ERROR",
                      message: "시스템 통신 오류가 발생했습니다. (테스트)",
                    })
                  }
                >
                  실패 테스트
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReceiptModal
        open={isReceiptOpen}
        merchant={selectedMerchant}
        receipt={selectedReceipt}
        onClose={() => setIsReceiptOpen(false)}
      />

      <PaymentResultModal
        state={paymentState}
        onClose={() => setPaymentState({ status: "idle" })}
      />
    </div>
  );
}
