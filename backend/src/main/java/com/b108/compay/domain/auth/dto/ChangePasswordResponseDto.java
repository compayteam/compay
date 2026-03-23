package com.b108.compay.domain.auth.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.OffsetDateTime;

@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "비밀번호 변경 응답 DTO")
public class ChangePasswordResponseDto {

    @Schema(description = "사원 ID (PK)", example = "12")
    private Long employeeId;

    @Schema(description = "최초 로그인 여부 (변경 후 무조건 false)", example = "false")
    private Boolean isFirstLogin;

    @Schema(description = "비밀번호 변경 일시", example = "2026-03-03T09:10:00+09:00")
    private OffsetDateTime changedAt;
}
