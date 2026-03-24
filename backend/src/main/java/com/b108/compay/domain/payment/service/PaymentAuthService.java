package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.passkey.entity.Passkey;
import com.b108.compay.domain.passkey.entity.PasskeyType;
import com.b108.compay.domain.passkey.repository.PasskeyRepository;
import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.payment.dto.PaymentAuthRequestDto;
import com.b108.compay.domain.payment.dto.PaymentAuthResponseDto;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

@Service
@RequiredArgsConstructor
public class PaymentAuthService {

    private final PasskeyRepository passkeyRepository;
    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final StringRedisTemplate redisTemplate;

    private static final String PIN_PATTERN = "^[0-9]{6}$";
    private static final int TOKEN_EXPIRY_SECONDS = 60;
    private static final String AUTH_PREFIX = "pay_auth:";

    /**
     * 결제 2차 인증 (PIN)
     */
    @Transactional(readOnly = true)
    public PaymentAuthResponseDto verifyPin(Long employeeId, PaymentAuthRequestDto request) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));
        if (employee.getIsBlocked()) {
            throw new CustomException(ErrorCode.PAYMENT_BLOCKED);
        }

        // 1. PIN 등록 여부 확인
        Passkey passkey = passkeyRepository.findByEmployeeIdAndTypeAndIsActiveTrue(employeeId, PasskeyType.PIN)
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
        // 토큰 저장 (나중에 QR 생성 시 검증용)
        redisTemplate.opsForValue().set(AUTH_PREFIX + token, String.valueOf(employeeId), TOKEN_EXPIRY_SECONDS,
                TimeUnit.SECONDS);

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
        String savedId = redisTemplate.opsForValue().get(AUTH_PREFIX + token);
        if (savedId == null || !savedId.equals(String.valueOf(employeeId))) {
            return false;
        }
        // 사용 후 삭제 (일회용)
        redisTemplate.delete(AUTH_PREFIX + token);
        return true;
    }

    /**
     * 결제 2차 인증 (생체)
     */
    @Transactional(readOnly = true)
    public PaymentAuthResponseDto verifyBiometric(Long employeeId, PaymentAuthRequestDto request) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));
        if (employee.getIsBlocked()) {
            throw new CustomException(ErrorCode.PAYMENT_BLOCKED);
        }

        Passkey passkey = passkeyRepository.findByEmployeeIdAndTypeAndIsActiveTrue(employeeId, PasskeyType.BIOMETRIC)
                .orElseThrow(() -> new CustomException(ErrorCode.PASSKEY_NOT_FOUND));

        if (!passwordEncoder.matches(request.getValue(), passkey.getCredentialHash())) {
            throw new CustomException(ErrorCode.INVALID_PASSKEY);
        }

        String token = "pay_auth_token_" + UUID.randomUUID().toString().replace("-", "").substring(0, 16);
        LocalDateTime now = LocalDateTime.now();
        redisTemplate.opsForValue().set(AUTH_PREFIX + token, String.valueOf(employeeId), TOKEN_EXPIRY_SECONDS,
                TimeUnit.SECONDS);

        return PaymentAuthResponseDto.builder()
                .paymentAuthToken(token)
                .expiresInSeconds(TOKEN_EXPIRY_SECONDS)
                .verifiedAt(now)
                .purpose(request.getPurpose())
                .build();
    }
}
