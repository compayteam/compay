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

    // type=PIN일 때 필수
    private String value;

    // type=BIOMETRIC일 때 필요 (추후 구현)
    // private String deviceId;
    // private String credentialId;
    // private String challengeId;
    // private String assertion;
    // private String deviceName;
}
