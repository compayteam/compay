package com.b108.compay.domain.payment.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * SSAFY 금융 API - 신용카드 결제 취소 응답 DTO.
 * Header.responseCode = "H0000" 이면 정상 처리.
 */
@Getter
@NoArgsConstructor
@AllArgsConstructor
public class FinopenDeleteResDto {

    @JsonProperty("Header")
    private Header header;

    @JsonProperty("REC")
    private Rec rec;

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Header {
        private String responseCode;
        private String responseMessage;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Rec {
        private String status;
    }
}
