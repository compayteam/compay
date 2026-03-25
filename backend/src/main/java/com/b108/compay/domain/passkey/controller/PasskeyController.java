package com.b108.compay.domain.passkey.controller;

import com.b108.compay.domain.auth.dto.LoginResponseDto;
import com.b108.compay.domain.auth.service.AuthService;
import com.b108.compay.domain.passkey.dto.*;
import com.b108.compay.domain.passkey.service.PasskeyService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Passkey API", description = "2차 인증 (PIN/생체) 관련 API")
@RestController
@RequestMapping("/api/v2/auth/passkeys")
@RequiredArgsConstructor
public class PasskeyController {

    private final PasskeyService passkeyService;
    private final AuthService authService;

    @Operation(summary = "PIN 등록", description = "최초 로그인 시 6자리 PIN을 등록합니다.")
    @PostMapping("/pin")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<PasskeyResponseDto> registerPin(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 → 지우기
            @Valid @RequestBody PasskeyRequestDto request) {
        // JWT 구현 후 → Long employeeId = Long.parseLong(authentication.getName());
        PasskeyResponseDto response = passkeyService.registerPin(employeeId, request);
        return ApiResponse.success("PIN 등록이 완료되었습니다.", response);
    }

    @Operation(summary = "생체 인증 등록", description = "디바이스 생체 인증 정보를 서버에 등록합니다.")
    @PostMapping("/biometric")
    @ResponseStatus(HttpStatus.CREATED)
    public ApiResponse<BiometricRegisterResponseDto> registerBiometric(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 → 지우기
            @Valid @RequestBody BiometricRegisterRequestDto request) {
        // JWT 구현 후 → Long employeeId = Long.parseLong(authentication.getName());
        BiometricRegisterResponseDto response = passkeyService.registerBiometric(employeeId, request);
        return ApiResponse.success("생체 인증이 성공적으로 등록되었습니다.", response);
    }

    @Operation(summary = "PIN 수정", description = "기존 PIN 확인 후 새 PIN으로 변경합니다.")
    @PutMapping("/pin")
    public ApiResponse<PinUpdateResponseDto> updatePin(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 → 지우기
            @Valid @RequestBody PinUpdateRequestDto request) {
        // JWT 구현 후 → Long employeeId = Long.parseLong(authentication.getName());
        PinUpdateResponseDto response = passkeyService.updatePin(employeeId, request);
        return ApiResponse.success("PIN 변경이 완료되었습니다.", response);
    }

    @Operation(summary = "PIN 인증", description = "입력한 PIN이 기존에 등록된 PIN과 일치하는지 확인합니다.")
    @PostMapping("/pin/verify")
    public ApiResponse<Void> verifyPin(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 → 지우기
            @Valid @RequestBody PinVerifyRequestDto request) {
        // JWT 구현 후 → Long employeeId = Long.parseLong(authentication.getName());
        passkeyService.verifyPin(employeeId, request);
        return ApiResponse.success("PIN 인증이 완료되었습니다.", null);
    }

    @Operation(summary = "생체 인증용 챌린지 생성", description = "생체 인증 서명을 위한 챌린지 텍스트를 생성합니다.")
    @GetMapping("/biometric/challenge")
    public ApiResponse<BiometricChallengeResponseDto> generateChallenge() {
        String challenge = passkeyService.generateBiometricChallenge();
        return ApiResponse.success("챌린지가 생성되었습니다.", new BiometricChallengeResponseDto(challenge));
    }

    @Operation(summary = "생체 인증 로그인", description = "생체 인증 서명을 검증하여 로그인을 처리합니다.")
    @PostMapping("/login/biometric")
    public ApiResponse<LoginResponseDto> loginWithBiometric(
            @Valid @RequestBody BiometricLoginRequestDto request) {
        Long employeeId = passkeyService.verifyBiometric(request.getLoginId(), request.getSignature(), request.getChallenge());
        LoginResponseDto loginResponse = authService.generateLoginResponse(employeeId);
        return ApiResponse.success("생체 인증 로그인에 성공했습니다.", loginResponse);
    }
}
