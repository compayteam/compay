package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.payment.dto.PaymentQrRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrResponseDto;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class PaymentQrService {

    private final PaymentAuthService paymentAuthService;
    private final EmployeeRepository employeeRepository;
    private final StringRedisTemplate redisTemplate;

    private static final int QR_EXPIRY_SECONDS = 60;
    private static final String QR_PREFIX = "QR_";
    private static final String PAYLOAD_SCHEME = "pay://";
    private static final String QR_REDIS_PREFIX = "pay_qr:";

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

        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));
        if (employee.getIsBlocked()) {
            throw new CustomException(ErrorCode.PAYMENT_BLOCKED);
        }

        // QR ID 생성
        String qrId = QR_PREFIX + UUID.randomUUID().toString().replace("-", "").substring(0, 8);
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime expiresAt = now.plusSeconds(QR_EXPIRY_SECONDS);

        // QR 데이터 저장
        redisTemplate.opsForValue().set(QR_REDIS_PREFIX + qrId, String.valueOf(employeeId), QR_EXPIRY_SECONDS, TimeUnit.SECONDS);

        return PaymentQrResponseDto.builder()
                .qrId(qrId)
                .qrPayload(PAYLOAD_SCHEME + qrId)
                .expiresInSeconds(QR_EXPIRY_SECONDS)
                .expiresAt(expiresAt)
                .build();
    }

    // QR ID로 직원 ID 조회 (1회성 보장을 위해 조회 즉시 삭제)
    public Long getEmployeeIdFromQr(String qrId) {
        if (qrId != null && qrId.startsWith(PAYLOAD_SCHEME)) {
            qrId = qrId.substring(PAYLOAD_SCHEME.length());
        }

        String key = QR_REDIS_PREFIX + qrId;
        String savedId = redisTemplate.opsForValue().get(key);

        if (savedId == null) {
            // Redis에서 값이 조회되지 않으면 만료되었거나 이미 사용된 QR
            throw new CustomException(ErrorCode.PAYMENT_AUTH_EXPIRED);
        }

        // 1회성 보장을 위해 사용된 QR ID 삭제
        redisTemplate.delete(key);

        return Long.parseLong(savedId);
    }
}
