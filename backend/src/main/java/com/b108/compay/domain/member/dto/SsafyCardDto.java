package com.b108.compay.domain.member.dto;

<<<<<<< HEAD
import com.b108.compay.global.infra.ssafy.SsafyHeader;
=======
>>>>>>> 5a04beb (feat: 카드 관련 api)
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

public class SsafyCardDto {

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ProductRequest {
        private String cardIssuerCode;
        private String cardName;
        private Long baselinePerformance;
        private Long maxBenefitLimit;
        private String cardDescription;
        private List<Benefit> cardBenefits;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Benefit {
        private String categoryId;
        private Double discountRate;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ProductResponse {
        @JsonProperty("REC")
        private ProductRecord rec;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ProductRecord {
        private String cardUniqueNo;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CreateRequest {
        private String cardUniqueNo;
        private String withdrawalAccountNo;
        private String withdrawalDate; // 1:월 ~ 7:일
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CreateResponse {
        @JsonProperty("REC")
        private CardRecord rec;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CardRecord {
        private String cardNo;
        private String cvc;
        private String cardUniqueNo;
        private String cardName;
        private String cardExpiryDate;
        private String withdrawalAccountNo;
        private String withdrawalDate;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TransactionRequest {
        private String cardNo;
        private String cvc;
        private String merchantName;
        private Long paymentAmount;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TransactionResponse {
        @JsonProperty("Header")
        private SsafyHeader header;
        @JsonProperty("REC")
        private TransactionRecord rec;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TransactionRecord {
        private Long transactionUniqueNo;
        private String cardNo;
        private String merchantName;
        private Long paymentAmount;
        private String transactionDate;
        private String transactionTime;
    }
}
