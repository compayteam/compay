package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.PaymentApproveRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrResponseDto;
import com.b108.compay.domain.payment.service.PaymentQrService;
import com.b108.compay.domain.payment.service.PaymentService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Payment API", description = "결제 관련 API")
@RestController
@RequestMapping("/api/v1/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentQrService paymentQrService;
    private final PaymentService paymentService;

    @Operation(summary = "결제 QR 생성", description = "결제 인증 토큰을 사용하여 결제용 QR 코드를 생성합니다.")
    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping("/qr")
    public ApiResponse<PaymentQrResponseDto> generateQr(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 삭제
            @Valid @RequestBody PaymentQrRequestDto request) {
        // TODO: JWT 구현 후 수정
        // JWT 구현 후 → Long employeeId = Long.parseLong(authentication.getName());

        PaymentQrResponseDto response = paymentQrService.generateQr(employeeId, request);

        return ApiResponse.success("결제 QR이 생성되었습니다.", response);
    }

    @Operation(summary = "결제 승인", description = "사용자가 결제 요청을 최종 승인합니다. 잔액에 따라 분할 결제가 발생할 수 있습니다.")
    @PostMapping("/approve")
    public ApiResponse<Void> approvePayment(
            @RequestParam("employeeId") Long employeeId, // TODO: JWT 구현 후 삭제
            @Valid @RequestBody PaymentApproveRequestDto dto) {

        paymentService.approvePayment(employeeId, dto);

        return ApiResponse.success("결제가 승인되었습니다.", null);
    }
}
