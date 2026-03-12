package com.b108.compay.domain.passkey.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class BiometricRegisterRequestDto {

    @NotBlank(message = "패스키 방식은 필수입니다.")
    private String type;

    @NotBlank(message = "디바이스 ID는 필수입니다.")
    private String deviceId;

    @NotBlank(message = "공개키는 필수입니다.")
    private String credentialId;

    @NotBlank(message = "디바이스 이름은 필수입니다.")
    private String deviceName;
}
