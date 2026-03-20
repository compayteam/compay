package com.b108.compay.domain.auth.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "최초 로그인 비밀번호 변경 요청 DTO")
public class ChangePasswordRequestDto {

    @NotBlank(message = "로그인 아이디는 필수 입력 값입니다.")
    @Schema(description = "로그인 아이디", example = "S1234567")
    private String loginId;

    @NotBlank(message = "임시 비밀번호는 필수 입력 값입니다.")
    @Schema(description = "발급 받은 기본 비밀번호 (임시 비밀번호)", example = "TempPassword!")
    private String tempPassword;

    @NotBlank(message = "새로운 비밀번호는 필수 입력 값입니다.")
    @Schema(description = "새로운 비밀번호 (영문, 숫자, 특수문자 포함 8~20자)", example = "NewPassword123!")
    private String newPassword;

    @NotBlank(message = "새로운 비밀번호 확인은 필수 입력 값입니다.")
    @Schema(description = "새로운 비밀번호 확인", example = "NewPassword123!")
    private String newPasswordConfirm;
}
