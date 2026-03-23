package com.b108.compay.domain.payment.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class PosPaymentResponseDto {

    @Schema(description = "결제 요청(트랜잭션) ID", example = "1")
    private Long transactionId;

    @Schema(description = "이상 결제(FDS) 감지 여부", example = "false")
    private Boolean isFdsFlagged;
}
