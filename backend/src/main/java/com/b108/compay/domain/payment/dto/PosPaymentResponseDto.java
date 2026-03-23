package com.b108.compay.domain.payment.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Getter;
import com.fasterxml.jackson.annotation.JsonFormat;

@Getter
@AllArgsConstructor
public class PosPaymentResponseDto {

    @Schema(description = "결제 요청(트랜잭션) ID", example = "823831068800563600", type = "string")
    @JsonFormat(shape = JsonFormat.Shape.STRING)
    private Long transactionId;

    @Schema(description = "이상 결제(FDS) 감지 여부", example = "false")
    private Boolean isFdsFlagged;
}
