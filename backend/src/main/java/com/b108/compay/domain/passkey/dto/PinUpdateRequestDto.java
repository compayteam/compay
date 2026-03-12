package com.b108.compay.domain.passkey.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class PinUpdateRequestDto {

    @NotBlank(message = "기존 PIN 번호는 필수입니다.")
    private String currentPin;

    @NotBlank(message = "새 PIN 번호는 필수입니다.")
    private String newPin;
}
