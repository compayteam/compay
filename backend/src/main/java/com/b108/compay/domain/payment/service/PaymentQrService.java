package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.dto.PaymentQrRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrResponseDto;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class PaymentQrService {

    private final PaymentAuthService paymentAuthService;

    private static final int QR_EXPIRY_SECONDS = 60;
    private static final String QR_PREFIX = "QR_";
    private static final String PAYLOAD_SCHEME = "pay://";

    // TODO: Redis로 교체 (현재 인메모리 임시 저장)
    private final Map<String, PaymentQrData> qrStore = new ConcurrentHashMap<>();

    // 결제 QR 생성
    public PaymentQrResponseDto generateQr(Long employeeId, PaymentQrRequestDto request) {
        // 결제 인증 토큰 검증
        if (request.getPaymentAuthToken() == null || request.getPaymentAuthToken().isBlank()) {
            throw new CustomException(ErrorCode.PAYMENT_AUTH_REQUIRED);
        }

        boolean isValid = paymentAuthService.validateToken(request.getPaymentAuthToken(), employeeId);
        if (!isValid) {
            throw new CustomException(ErrorCode.PAYMENT_AUTH_INVALID);
        }

        // QR ID 생성
        String qrId = QR_PREFIX + UUID.randomUUID().toString().replace("-", "").substring(0, 8);
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime expiresAt = now.plusSeconds(QR_EXPIRY_SECONDS);

        // QR 데이터 저장
        qrStore.put(qrId, new PaymentQrData(employeeId, expiresAt));

        return PaymentQrResponseDto.builder()
                .qrId(qrId)
                .qrPayload(PAYLOAD_SCHEME + qrId)
                .expiresInSeconds(QR_EXPIRY_SECONDS)
                .expiresAt(expiresAt)
                .build();
    }

    // QR ID로 직원 ID 조회
    public Long getEmployeeIdFromQr(String qrId) {
        PaymentQrData data = qrStore.get(qrId);
        if (data == null) {
            throw new CustomException(ErrorCode.PAYMENT_AUTH_INVALID);
        }
        if (data.expiresAt().isBefore(LocalDateTime.now())) {
            qrStore.remove(qrId);
            throw new CustomException(ErrorCode.PAYMENT_AUTH_EXPIRED);
        }
        return data.employeeId();
    }

    // 결제 QR 데이터 내부 레코드
    private record PaymentQrData(Long employeeId, LocalDateTime expiresAt) {
    }
}
