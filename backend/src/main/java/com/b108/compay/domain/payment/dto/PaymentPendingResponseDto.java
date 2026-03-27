package com.b108.compay.domain.payment.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PaymentPendingResponseDto {
    @JsonFormat(shape = JsonFormat.Shape.STRING)
    private Long requestId;
    private String merchantName;
    private Long amount;
}
