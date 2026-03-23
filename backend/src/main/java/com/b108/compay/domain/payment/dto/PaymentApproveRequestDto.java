package com.b108.compay.domain.payment.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import com.fasterxml.jackson.annotation.JsonFormat;
import io.swagger.v3.oas.annotations.media.Schema;

@Getter
@NoArgsConstructor
public class PaymentApproveRequestDto {
    @NotNull(message = "요청 ID는 필수입니다.")
    @Schema(description = "결제 요청 ID", example = "823831068800563600", type = "string")
    @JsonFormat(shape = JsonFormat.Shape.STRING)
    private Long requestId;

    private String approvalType;
}
