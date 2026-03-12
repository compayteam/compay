package com.b108.compay.domain.passkey.service;

import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.passkey.dto.BiometricRegisterRequestDto;
import com.b108.compay.domain.passkey.dto.BiometricRegisterResponseDto;
import com.b108.compay.domain.passkey.dto.PasskeyRequestDto;
import com.b108.compay.domain.passkey.dto.PasskeyResponseDto;
import com.b108.compay.domain.passkey.entity.Passkey;
import com.b108.compay.domain.passkey.entity.PasskeyType;
import com.b108.compay.domain.passkey.repository.PasskeyRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class PasskeyService {

    private final EmployeeRepository employeeRepository;
    private final PasskeyRepository passkeyRepository;
    private final BCryptPasswordEncoder passwordEncoder;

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
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        // 2. 최초 로그인 상태 확인 (isFirstLogin == false이면 등록 차단)
        if (!employee.getIsFirstLogin()) {
            throw new CustomException(ErrorCode.FIRST_LOGIN_REQUIRED);
        }

        // 3. PIN 형식 검증 (6자리 숫자)
        if (!request.getValue().matches(PIN_PATTERN)) {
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

        // 2. credentialId(공개키) 해시 저장
        String credentialHash = passwordEncoder.encode(request.getCredentialId());

        Passkey passkey = Passkey.builder()
                .employeeId(employeeId)
                .type(PasskeyType.BIOMETRIC)
                .credentialHash(credentialHash)
                .deviceId(request.getDeviceId())
                .credentialId(request.getCredentialId())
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
}
