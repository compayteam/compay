package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.passkey.entity.Passkey;
import com.b108.compay.domain.passkey.entity.PasskeyType;
import com.b108.compay.domain.passkey.repository.PasskeyRepository;
import com.b108.compay.domain.payment.dto.PaymentAuthRequestDto;
import com.b108.compay.domain.payment.dto.PaymentAuthResponseDto;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

@Service
@RequiredArgsConstructor
public class PaymentAuthService {

    private final PasskeyRepository passkeyRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    private static final String PIN_PATTERN = "^[0-9]{6}$";
    private static final int TOKEN_EXPIRY_SECONDS = 60;

    // TODO: Redis로 교체 (현재 인메모리 임시 저장)
    private final Map<String, PaymentAuthToken> tokenStore = new ConcurrentHashMap<>();

    /**
     * 결제 2차 인증 (PIN)
     */
    @Transactional(readOnly = true)
    public PaymentAuthResponseDto verifyPin(Long employeeId, PaymentAuthRequestDto request) {
        // 1. PIN 등록 여부 확인
        Passkey passkey = passkeyRepository.findByEmployeeIdAndType(employeeId, PasskeyType.PIN)
                .orElseThrow(() -> new CustomException(ErrorCode.PASSKEY_NOT_REGISTERED));

        // 2. PIN 형식 검증
        if (request.getValue() == null || !request.getValue().matches(PIN_PATTERN)) {
            throw new CustomException(ErrorCode.INVALID_PIN_FORMAT);
        }

        // 3. PIN 일치 확인
        if (!passwordEncoder.matches(request.getValue(), passkey.getCredentialHash())) {
            throw new CustomException(ErrorCode.INVALID_PASSKEY);
        }

        // 4. 결제 인증 토큰 발급
        String token = "pay_auth_token_" + UUID.randomUUID().toString().replace("-", "").substring(0, 16);
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime expiresAt = now.plusSeconds(TOKEN_EXPIRY_SECONDS);

        // 토큰 저장 (나중에 QR 생성 시 검증용)
        tokenStore.put(token, new PaymentAuthToken(employeeId, request.getPurpose(), expiresAt));

        return PaymentAuthResponseDto.builder()
                .paymentAuthToken(token)
                .expiresInSeconds(TOKEN_EXPIRY_SECONDS)
                .verifiedAt(now)
                .purpose(request.getPurpose())
                .build();
    }

    /**
     * 결제 인증 토큰 검증 (QR 생성 시 사용)
     */
    public boolean validateToken(String token, Long employeeId) {
        PaymentAuthToken authToken = tokenStore.get(token);
        if (authToken == null) {
            return false;
        }
        if (authToken.expiresAt().isBefore(LocalDateTime.now())) {
            tokenStore.remove(token);
            return false;
        }
        if (!authToken.employeeId().equals(employeeId)) {
            return false;
        }
        // 사용 후 삭제 (일회용)
        tokenStore.remove(token);
        return true;
    }

    /**
     * 결제 인증 토큰 내부 레코드
     */
    private record PaymentAuthToken(Long employeeId, String purpose, LocalDateTime expiresAt) {
    }
}
