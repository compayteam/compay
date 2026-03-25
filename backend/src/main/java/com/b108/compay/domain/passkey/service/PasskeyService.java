package com.b108.compay.domain.passkey.service;

import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.passkey.dto.BiometricRegisterRequestDto;
import com.b108.compay.domain.passkey.dto.BiometricRegisterResponseDto;
import com.b108.compay.domain.passkey.dto.PasskeyRequestDto;
import com.b108.compay.domain.passkey.dto.PasskeyResponseDto;
import com.b108.compay.domain.passkey.dto.PinUpdateRequestDto;
import com.b108.compay.domain.passkey.dto.PinUpdateResponseDto;
import com.b108.compay.domain.passkey.dto.PinVerifyRequestDto;
import com.b108.compay.domain.passkey.entity.Passkey;
import com.b108.compay.domain.passkey.entity.PasskeyType;
import com.b108.compay.domain.passkey.repository.PasskeyRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.security.KeyFactory;
import java.security.PublicKey;
import java.security.Signature;
import java.security.spec.X509EncodedKeySpec;
import java.util.Base64;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class PasskeyService {

    private final EmployeeRepository employeeRepository;
    private final PasskeyRepository passkeyRepository;
    private final PasswordEncoder passwordEncoder;

    // TODO: Redis 등으로 변경 (현재는 메모리 기반 데모용)
    private final ConcurrentHashMap<String, LocalDateTime> challengeStore = new ConcurrentHashMap<>();

    // 숫자만 + 6자리
    private static final String PIN_PATTERN = "^[0-9]{6}$";

    /**
     * PIN 등록
     * - 최초 로그인(isFirstLogin=true) 상태에서만 등록 가능
     * - PIN은 6자리 숫자
     * - 등록 완료 시 isFirstLogin을 false로 변경
     */
    @Transactional
    public PasskeyResponseDto registerPin(Long employeeId, PasskeyRequestDto request) {
        // 1. 직원 조회
        Employee employee = employeeRepository.findById(employeeId)
                // [예외 상황] DB에 해당 ID의 직원이 존재하지 않을 때 발생
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        // 2. 최초 로그인 상태 확인 (isFirstLogin == false이면 등록 차단)
        if (!employee.getIsFirstLogin()) {
            // [예외 상황] 이미 PIN을 등록했거나 기타 사유로 최초 로그인이 아닐 때 중복/재등록을 막기 위해 발생
            throw new CustomException(ErrorCode.FIRST_LOGIN_REQUIRED);
        }

        // 3. PIN 형식 검증 (6자리 숫자)
        if (!request.getValue().matches(PIN_PATTERN)) {
            // [예외 상황] 사용자가 입력한 PIN이 6자리 숫자가 아닐 때 발생 (예: "123", "abcdef" 등)
            throw new CustomException(ErrorCode.INVALID_PIN_FORMAT);
        }

        // 4. PIN 해시 후 Passkey 생성 및 저장
        String hashedPin = passwordEncoder.encode(request.getValue());

        Passkey passkey = Passkey.builder()
                .employeeId(employeeId)
                .type(PasskeyType.PIN)
                .credentialHash(hashedPin)
                .build();

        Passkey savedPasskey = passkeyRepository.save(passkey);

        // 5. 최초 로그인 상태 해제
        employee.completeFirstLogin();

        // 6. 응답 반환
        return PasskeyResponseDto.builder()
                .passkeyId(savedPasskey.getPasskeyId())
                .type(savedPasskey.getType().name())
                .createdAt(savedPasskey.getCreatedAt())
                .build();
    }

    /**
     * 생체 인증 등록
     * - (중요) PIN으로 인증 후 사용 가능하도록
     * - 기존 생체 인증이 있다면 무효화(isActive=false) 처리 후 새로 등록
     */
    @Transactional
    public BiometricRegisterResponseDto registerBiometric(Long employeeId, BiometricRegisterRequestDto request) {
        // 1. 기존 활성화된 생체 인증이 있으면 무효화 (기기 변경 등 대비)
        passkeyRepository.findByEmployeeIdAndTypeAndIsActiveTrue(employeeId, PasskeyType.BIOMETRIC)
                .ifPresent(Passkey::deactivate);

        // 2. credentialId(공개키) 저장 (서명 검증을 위해 해싱하지 않음)
        // react-native-biometrics에서 보내는 공개키는 보통 Base64 형태임
        String credentialId = request.getCredentialId();

        Passkey passkey = Passkey.builder()
                .employeeId(employeeId)
                .type(PasskeyType.BIOMETRIC)
                .credentialHash("BIOMETRIC_KEY") // 기존 필드 호환성을 위해 더미값 유지
                .deviceId(request.getDeviceId())
                .credentialId(credentialId)
                .deviceName(request.getDeviceName())
                .build();

        Passkey savedPasskey = passkeyRepository.save(passkey);

        // 3. 응답 반환
        return BiometricRegisterResponseDto.builder()
                .passkeyId(savedPasskey.getPasskeyId())
                .employeeId(employeeId)
                .type(savedPasskey.getType().name())
                .isActive(savedPasskey.getIsActive())
                .registeredAt(savedPasskey.getCreatedAt())
                .deviceInfo(BiometricRegisterResponseDto.DeviceInfo.builder()
                        .deviceId(savedPasskey.getDeviceId())
                        .deviceName(savedPasskey.getDeviceName())
                        .build())
                .build();
    }

    /**
     * PIN 수정
     */
    @Transactional
    public PinUpdateResponseDto updatePin(Long employeeId, PinUpdateRequestDto request) {
        Passkey passkey = passkeyRepository.findByEmployeeIdAndTypeAndIsActiveTrue(employeeId, PasskeyType.PIN)
                // 해당 사용자가 이전에 PIN을 등록한 적이 없거나 활성화된 PIN 정보가 없을 때 발생
                .orElseThrow(() -> new CustomException(ErrorCode.PASSKEY_NOT_FOUND));

        // 기존 PIN 인증은 별도 처리되므로, 여기서는 새로 입력한 PIN과 기존 PIN이 같은지만 비교 (보안/정책 상 금지)
        if (request.getCurrentPin().equals(request.getNewPin())) {
            throw new CustomException(ErrorCode.SAME_PIN);
        }

        if (!request.getNewPin().matches(PIN_PATTERN)) {
            // 새로 설정하려는 PIN(newPin)이 6자리 숫자가 아닐 때 발생
            throw new CustomException(ErrorCode.INVALID_PIN_FORMAT);
        }

        String newHashedPin = passwordEncoder.encode(request.getNewPin());
        passkey.updateCredentialHash(newHashedPin);

        return PinUpdateResponseDto.builder()
                .updatedAt(passkey.getUpdatedAt())
                .build();
    }

    /**
     * 기존 PIN 확인
     */
    @Transactional(readOnly = true)
    public void verifyPin(Long employeeId, PinVerifyRequestDto request) {
        Passkey passkey = passkeyRepository.findByEmployeeIdAndTypeAndIsActiveTrue(employeeId, PasskeyType.PIN)
                .orElseThrow(() -> new CustomException(ErrorCode.PASSKEY_NOT_FOUND));

        if (!request.getValue().matches(PIN_PATTERN)) {
            throw new CustomException(ErrorCode.INVALID_PIN_FORMAT);
        }

        if (!passwordEncoder.matches(request.getValue(), passkey.getCredentialHash())) {
            throw new CustomException(ErrorCode.INVALID_PIN);
        }
    }

    /**
     * 생체 인증 챌린지 생성
     */
    public String generateBiometricChallenge() {
        String challenge = UUID.randomUUID().toString();
        challengeStore.put(challenge, LocalDateTime.now().plusMinutes(5));
        return challenge;
    }

    /**
     * 생체 인증 서명 검증 및 로그인 처리
     */
    @Transactional(readOnly = true)
    public Long verifyBiometric(String loginId, String signatureStr, String challenge) {
        // 1. 챌린지 유효성 검사
        LocalDateTime expiry = challengeStore.get(challenge);
        if (expiry == null || expiry.isBefore(LocalDateTime.now())) {
            challengeStore.remove(challenge);
            throw new CustomException(ErrorCode.EXPIRED_CHALLENGE);
        }
        challengeStore.remove(challenge);

        // 2. 사용자 및 활성화된 생체 인증 정보 조회
        Employee employee = employeeRepository.findByLoginId(loginId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        Passkey passkey = passkeyRepository.findByEmployeeIdAndTypeAndIsActiveTrue(employee.getEmployeeId(), PasskeyType.BIOMETRIC)
                .orElseThrow(() -> new CustomException(ErrorCode.PASSKEY_NOT_FOUND));

        // 3. 서명 검증 (RS256)
        try {
            byte[] publicBytes = Base64.getDecoder().decode(passkey.getCredentialId());
            X509EncodedKeySpec keySpec = new X509EncodedKeySpec(publicBytes);
            KeyFactory keyFactory = KeyFactory.getInstance("RSA");
            PublicKey publicKey = keyFactory.generatePublic(keySpec);

            Signature sig = Signature.getInstance("SHA256withRSA");
            sig.initVerify(publicKey);
            sig.update(challenge.getBytes());

            byte[] signatureBytes = Base64.getDecoder().decode(signatureStr);
            if (!sig.verify(signatureBytes)) {
                throw new CustomException(ErrorCode.INVALID_SIGNATURE);
            }
        } catch (Exception e) {
            throw new CustomException(ErrorCode.BIOMETRIC_VERIFICATION_FAILED);
        }

        return employee.getEmployeeId();
    }
}
