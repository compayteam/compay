package com.b108.compay.domain.passkey.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class BiometricLoginRequestDto {

    @NotBlank(message = "아이디는 필수입니다.")
    private String loginId;

    @NotBlank(message = "서명 정보는 필수입니다.")
    private String signature;

    @NotBlank(message = "챌린지 정보는 필수입니다.")
    private String challenge;
}
