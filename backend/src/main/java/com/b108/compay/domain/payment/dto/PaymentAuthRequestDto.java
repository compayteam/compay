package com.b108.compay.domain.payment.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class PaymentAuthRequestDto {

    @NotBlank(message = "패스키 방식은 필수입니다.")
    private String type;

    @NotBlank(message = "요청 목적은 필수입니다.")
    private String purpose;

    // PIN 또는 BIOMETRIC 서명값
    private String value;

    // BIOMETRIC 전용 필드
    private String challenge;
}
