package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.PaymentAuthRequestDto;
import com.b108.compay.domain.payment.dto.PaymentAuthResponseDto;
import com.b108.compay.domain.payment.service.PaymentAuthService;
import com.b108.compay.global.common.ApiResponse;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Payment Auth API", description = "결제 2차 인증 API")
@RestController
@RequestMapping("/api/v1/payments/auth")
@RequiredArgsConstructor
public class PaymentAuthController {

    private final PaymentAuthService paymentAuthService;

    @Operation(summary = "결제 2차 인증", description = "PIN 또는 생체 인증으로 결제 인증 토큰을 발급합니다.")
    @PostMapping("/verify")
    public ApiResponse<PaymentAuthResponseDto> verify(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 → 지우기
            @Valid @RequestBody PaymentAuthRequestDto request) {
        // JWT 구현 후 → Long employeeId = Long.parseLong(authentication.getName());

        PaymentAuthResponseDto response = switch (request.getType().toUpperCase()) {
            case "PIN" -> paymentAuthService.verifyPin(employeeId, request);
            case "BIOMETRIC" -> throw new CustomException(ErrorCode.UNSUPPORTED_AUTH_TYPE);
            default -> throw new CustomException(ErrorCode.UNSUPPORTED_AUTH_TYPE);
        };

        return ApiResponse.success("결제 인증에 성공했습니다.", response);
    }
}
