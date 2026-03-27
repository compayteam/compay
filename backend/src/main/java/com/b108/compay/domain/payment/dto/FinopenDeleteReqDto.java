package com.b108.compay.domain.payment.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * SSAFY 금융 API - 신용카드 결제 취소 요청 DTO.
 * POST https://finopenapi.ssafy.io/ssafy/api/v1/edu/creditCard/deleteTransaction
 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FinopenDeleteReqDto {

    @JsonProperty("Header")
    private Header header;

    private String cardNo;
    private String cvc;
    private Long transactionUniqueNo;

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Header {
        private String apiName;
        private String transmissionDate;
        private String transmissionTime;
        private String institutionCode;
        private String fintechAppNo;
        private String apiServiceCode;
        private String institutionTransactionUniqueNo;
        private String apiKey;
        private String userKey;
    }
}
