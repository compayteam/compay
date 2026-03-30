package com.b108.compay.domain.card.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class CardRegisterRequestDto {

    private String cardName;

    @NotBlank(message = "카드 번호는 필수입니다.")
    @Pattern(regexp = "^\\d{16}$", message = "카드 번호 형식이 올바르지 않습니다.")
    private String cardNumber;

    @NotBlank(message = "유효기간은 필수입니다.")
    @Pattern(regexp = "^(0[1-9]|1[0-2])/\\d{2}$", message = "유효기간 형식이 올바르지 않습니다. (MM/YY)")
    private String expiryDate;

    @NotBlank(message = "CVC는 필수입니다.")
    @Pattern(regexp = "^\\d{3,4}$", message = "CVC 형식이 올바르지 않습니다.")
    private String cvc;

    @NotNull(message = "자동결제 동의 여부는 필수입니다.")
    private Boolean isAutoPaymentConsented;

    private String cardPassword;
}
