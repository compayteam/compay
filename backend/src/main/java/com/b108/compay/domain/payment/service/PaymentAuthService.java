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
import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;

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
    private static final String CHALLENGE_PREFIX = "biometric_challenge:";
    private static final int CHALLENGE_EXPIRY_SECONDS = 300;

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
     * 생체 인증용 챌린지 생성
     */
    public String generateChallenge() {
        String challenge = UUID.randomUUID().toString();
        redisTemplate.opsForValue().set(CHALLENGE_PREFIX + challenge, "true", CHALLENGE_EXPIRY_SECONDS, TimeUnit.SECONDS);
        return challenge;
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

        // 1. 챌린지 검증
        String challenge = request.getChallenge();
        if (challenge == null || redisTemplate.opsForValue().get(CHALLENGE_PREFIX + challenge) == null) {
            throw new CustomException(ErrorCode.EXPIRED_CHALLENGE);
        }
        redisTemplate.delete(CHALLENGE_PREFIX + challenge);

        // 2. 패스키 정보 조회
        Passkey passkey = passkeyRepository.findByEmployeeIdAndTypeAndIsActiveTrue(employeeId, PasskeyType.BIOMETRIC)
                .orElseThrow(() -> new CustomException(ErrorCode.PASSKEY_NOT_FOUND));

        // 3. 서명 검증
        try {
            byte[] publicBytes = Base64.getDecoder().decode(passkey.getCredentialId());
            X509EncodedKeySpec keySpec = new X509EncodedKeySpec(publicBytes);
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PublicKey publicKey = keyFactory.generatePublic(keySpec);

            Signature sig = Signature.getInstance("SHA256withRSA");
            sig.initVerify(publicKey);
            sig.update(challenge.getBytes());

            byte[] signatureBytes = Base64.getDecoder().decode(request.getValue()); // 서명값은 value 필드로 옴
            if (!sig.verify(signatureBytes)) {
                throw new CustomException(ErrorCode.INVALID_SIGNATURE);
            }
        } catch (Exception e) {
            throw new CustomException(ErrorCode.BIOMETRIC_VERIFICATION_FAILED);
        }

        // 4. 결제 인증 토큰 발급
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
