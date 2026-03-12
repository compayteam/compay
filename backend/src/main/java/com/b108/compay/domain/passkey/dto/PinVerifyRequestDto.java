package com.b108.compay.domain.passkey.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class PinVerifyRequestDto {

    @NotBlank(message = "PIN 번호는 필수입니다.")
    private String value;
}
