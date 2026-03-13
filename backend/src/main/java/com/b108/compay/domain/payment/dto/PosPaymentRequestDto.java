package com.b108.compay.domain.payment.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class PosPaymentRequestDto {
    @NotBlank(message = "QR ID는 필수입니다.")
    private String qrId;

    @NotNull(message = "가맹점 ID는 필수입니다.")
    private Long merchantId;

    @NotNull(message = "결제 금액은 필수입니다.")
    private Long amount;

    @NotBlank(message = "업종 코드(MCC)는 필수입니다.")
    private String mccCode;
}
