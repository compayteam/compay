package com.b108.compay.domain.passkey.controller;

import com.b108.compay.domain.passkey.dto.PasskeyRequestDto;
import com.b108.compay.domain.passkey.dto.PasskeyResponseDto;
import com.b108.compay.domain.passkey.service.PasskeyService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Passkey API", description = "2차 인증 (PIN/생체) 관련 API")
@RestController
@RequestMapping("/api/v1/auth/passkeys")
@RequiredArgsConstructor
public class PasskeyController {

    private final PasskeyService passkeyService;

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
}
