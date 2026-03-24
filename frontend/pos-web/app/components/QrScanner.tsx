"use client";

import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

type QrScannerProps = {
  onScan: (qrId: string) => void;
};

type ScannerStatus = "idle" | "active" | "error";

export function QrScanner({ onScan }: QrScannerProps) {
  const [status, setStatus] = useState<ScannerStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const processingRef = useRef(false);

  const stopScanner = async () => {
    if (!scannerRef.current) {
      return;
    }

    try {
      await scannerRef.current.stop();
      await scannerRef.current.clear();
    } finally {
      scannerRef.current = null;
      processingRef.current = false;
      setStatus("idle");
    }
  };

  const startScanner = async () => {
    if (scannerRef.current) {
      return;
    }

    setErrorMessage(null);

    try {
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;
      setStatus("active");

      await scanner.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 240, height: 240 } },
        (decodedText) => {
          if (processingRef.current) {
            return;
          }

          processingRef.current = true;
          onScan(decodedText);
          void stopScanner();
        },
        () => {
          return;
        }
      );
    } catch (error) {
      setStatus("error");
      setErrorMessage("카메라 접근에 실패했습니다. 권한을 확인해주세요.");
      await stopScanner();
    }
  };

  useEffect(() => {
    return () => {
      void stopScanner();
    };
  }, []);

  return (
    <div className="panel">
      <div className="panel-header">
        <div>
          <p className="text-sm text-muted">QR 스캔</p>
          <h3 className="text-lg font-semibold text-ink">카메라로 QR을 스캔해주세요</h3>
        </div>
        <button
          type="button"
          className={status === "active" ? "ghost-btn" : "primary-btn"}
          onClick={status === "active" ? stopScanner : startScanner}
        >
          {status === "active" ? "스캔 중지" : "스캔 시작"}
        </button>
      </div>
      <div className="qr-box">
        <div id="qr-reader" className="qr-reader" />
        {status !== "active" && (
          <div className="qr-hint">
            <p>카메라를 시작하면 자동으로 QR을 인식합니다.</p>
          </div>
        )}
      </div>
      {errorMessage && <p className="text-sm text-danger">{errorMessage}</p>}
    </div>
  );
}
