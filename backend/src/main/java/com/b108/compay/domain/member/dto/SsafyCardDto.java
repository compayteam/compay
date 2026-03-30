package com.b108.compay.domain.member.dto;

import com.b108.compay.global.infra.ssafy.SsafyHeader;
import com.fasterxml.jackson.annotation.JsonAlias;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.*;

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

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class CardRecord {
        @JsonProperty("cardNo")
        @JsonAlias({"cardNo", "cardNo"})
        private String cardNo;

        @JsonProperty("cvc")
        @JsonAlias({"cvc", "CVC"})
        private String cvc;

        @JsonProperty("cardUniqueNo")
        private String cardUniqueNo;

        @JsonProperty("cardName")
        @JsonAlias({"cardName", "cardName"})
        private String cardName;

        @JsonProperty("cardExpiryDate")
        private String cardExpiryDate;

        @JsonProperty("withdrawalAccountNo")
        private String withdrawalAccountNo;

        @JsonProperty("withdrawalDate")
        private String withdrawalDate;

        public CardRecord() {}

        public CardRecord(String cardNo, String cvc, String cardUniqueNo, String cardName, String cardExpiryDate, String withdrawalAccountNo, String withdrawalDate) {
            this.cardNo = cardNo;
            this.cvc = cvc;
            this.cardUniqueNo = cardUniqueNo;
            this.cardName = cardName;
            this.cardExpiryDate = cardExpiryDate;
            this.withdrawalAccountNo = withdrawalAccountNo;
            this.withdrawalDate = withdrawalDate;
        }

        public String getCardNo() { return cardNo; }
        public void setCardNo(String cardNo) { this.cardNo = cardNo; }
        public String getCvc() { return cvc; }
        public void setCvc(String cvc) { this.cvc = cvc; }
        public String getCardUniqueNo() { return cardUniqueNo; }
        public void setCardUniqueNo(String cardUniqueNo) { this.cardUniqueNo = cardUniqueNo; }
        public String getCardName() { return cardName; }
        public void setCardName(String cardName) { this.cardName = cardName; }
        public String getCardExpiryDate() { return cardExpiryDate; }
        public void setCardExpiryDate(String cardExpiryDate) { this.cardExpiryDate = cardExpiryDate; }
        public String getWithdrawalAccountNo() { return withdrawalAccountNo; }
        public void setWithdrawalAccountNo(String withdrawalAccountNo) { this.withdrawalAccountNo = withdrawalAccountNo; }
        public String getWithdrawalDate() { return withdrawalDate; }
        public void setWithdrawalDate(String withdrawalDate) { this.withdrawalDate = withdrawalDate; }

        public static CardRecordBuilder builder() {
            return new CardRecordBuilder();
        }

        public static class CardRecordBuilder {
            private String cardNo;
            private String cvc;
            private String cardUniqueNo;
            private String cardName;
            private String cardExpiryDate;
            private String withdrawalAccountNo;
            private String withdrawalDate;

            public CardRecordBuilder cardNo(String cardNo) { this.cardNo = cardNo; return this; }
            public CardRecordBuilder cvc(String cvc) { this.cvc = cvc; return this; }
            public CardRecordBuilder cardUniqueNo(String cardUniqueNo) { this.cardUniqueNo = cardUniqueNo; return this; }
            public CardRecordBuilder cardName(String cardName) { this.cardName = cardName; return this; }
            public CardRecordBuilder cardExpiryDate(String cardExpiryDate) { this.cardExpiryDate = cardExpiryDate; return this; }
            public CardRecordBuilder withdrawalAccountNo(String withdrawalAccountNo) { this.withdrawalAccountNo = withdrawalAccountNo; return this; }
            public CardRecordBuilder withdrawalDate(String withdrawalDate) { this.withdrawalDate = withdrawalDate; return this; }
            public CardRecord build() {
                return new CardRecord(cardNo, cvc, cardUniqueNo, cardName, cardExpiryDate, withdrawalAccountNo, withdrawalDate);
            }
        }
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class TransactionRequest {
        private String cardNo;
        private String cvc;
        private String merchantId;
        private Long paymentBalance;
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
        private String merchantId;
        private Long paymentBalance;
        private String transactionDate;
        private String transactionTime;
    }

    @JsonIgnoreProperties(ignoreUnknown = true)
    public static class ListResponse {
        @JsonProperty("Header")
        private SsafyHeader header;

        @JsonProperty("REC")
        private List<CardRecord> recList;

        public ListResponse() {}

        public ListResponse(SsafyHeader header, List<CardRecord> recList) {
            this.header = header;
            this.recList = recList;
        }

        public SsafyHeader getHeader() { return header; }
        public void setHeader(SsafyHeader header) { this.header = header; }
        public List<CardRecord> getRecList() { return recList; }
        public void setRecList(List<CardRecord> recList) { this.recList = recList; }

        public static ListResponseBuilder builder() {
            return new ListResponseBuilder();
        }

        public static class ListResponseBuilder {
            private SsafyHeader header;
            private List<CardRecord> recList;

            public ListResponseBuilder header(SsafyHeader header) { this.header = header; return this; }
            public ListResponseBuilder recList(List<CardRecord> recList) { this.recList = recList; return this; }
            public ListResponse build() {
                return new ListResponse(header, recList);
            }
        }
    }
}
