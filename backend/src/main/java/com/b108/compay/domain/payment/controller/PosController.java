package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.PosPaymentRequestDto;
import com.b108.compay.domain.payment.dto.PosPaymentResponseDto;
import com.b108.compay.domain.payment.service.PaymentService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@Tag(name = "POS API", description = "가맹점 POS 관련 API")
@RestController
@RequestMapping("/api/v2/pos")
@RequiredArgsConstructor
public class PosController {

    private final PaymentService paymentService;

    @Operation(summary = "QR 결제 요청 (POS)", description = "가맹점 POS에서 사용자의 QR을 스캔하여 결제를 요청합니다.")
    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping("/payments/qr")
    public ApiResponse<PosPaymentResponseDto> requestPayment(@Valid @RequestBody PosPaymentRequestDto dto) {
        PosPaymentResponseDto response = paymentService.requestPaymentByPos(dto);
        return ApiResponse.success("결제 요청이 생성되었습니다.", response);
    }

    @Operation(summary = "가맹점 결제 최종 승인", description = "가맹점이 QR 스캔 후 정상 결제를 최종 승인합니다.")
    @PostMapping("/payments/{transactionId}/approve")
    public ApiResponse<Void> approvePaymentByPos(@PathVariable Long transactionId) {
        paymentService.approvePaymentByPos(transactionId);
        return ApiResponse.success("가맹점 결제가 정상적으로 승인되었습니다.", null);
    }
}
