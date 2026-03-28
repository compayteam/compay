package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.BalanceResponseDto;
import com.b108.compay.domain.payment.service.PaymentService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Balance API", description = "한도 및 잔액 관련 API")
@RestController
@RequestMapping("/api/v2/cards/categories")
@RequiredArgsConstructor
public class BalanceController {

    private final PaymentService paymentService;

    @Operation(summary = "카테고리별 한도/잔액 조회", description = "현재 사용자의 모든 카테고리별 한도와 사용액, 잔액을 조회합니다.")
    @GetMapping("/balance")
    public ApiResponse<BalanceResponseDto> getBalances(
            @AuthenticationPrincipal Long employeeId
    ) {
        if (employeeId == null) {
            return ApiResponse.error("인증 정보가 없습니다.");
        }
        BalanceResponseDto response = paymentService.getBalances(employeeId);
        return ApiResponse.success("한도 조회에 성공했습니다.", response);
    }
}
