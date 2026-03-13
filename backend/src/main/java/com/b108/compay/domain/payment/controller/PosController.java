package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.PosPaymentRequestDto;
import com.b108.compay.domain.payment.service.PaymentService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@Tag(name = "POS API", description = "가맹점 POS 관련 API")
@RestController
@RequestMapping("/api/v1/pos")
@RequiredArgsConstructor
public class PosController {

    private final PaymentService paymentService;

    @Operation(summary = "QR 결제 요청 (POS)", description = "가맹점 POS에서 사용자의 QR을 스캔하여 결제를 요청합니다.")
    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping("/payments/qr")
    public ApiResponse<Map<String, Long>> requestPayment(@Valid @RequestBody PosPaymentRequestDto dto) {
        Long requestId = paymentService.requestPaymentByPos(dto);
        return ApiResponse.success("결제 요청이 생성되었습니다. 사용자의 승인을 기다립니다.", Map.of("transactionId", requestId));
    }
}
