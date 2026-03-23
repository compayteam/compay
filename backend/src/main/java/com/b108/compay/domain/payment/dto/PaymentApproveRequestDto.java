package com.b108.compay.domain.payment.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class PaymentApproveRequestDto {
    @NotNull(message = "요청 ID는 필수입니다.")
    private Long requestId;

    private String approvalType;
}
