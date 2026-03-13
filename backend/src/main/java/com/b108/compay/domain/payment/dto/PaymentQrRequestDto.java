package com.b108.compay.domain.payment.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class PaymentQrRequestDto {

    @NotBlank(message = "결제 인증 토큰은 필수입니다.")
    private String paymentAuthToken;

    public PaymentQrRequestDto(String paymentAuthToken) {
        this.paymentAuthToken = paymentAuthToken;
    }
}
