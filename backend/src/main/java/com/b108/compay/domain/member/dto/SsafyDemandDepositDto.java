package com.b108.compay.domain.member.dto;

import com.b108.compay.global.infra.ssafy.SsafyHeader;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

public class SsafyDemandDepositDto {

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CreateRequest {
        private String bankCode;
        private String accountName;
        private String accountDescription;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class CreateResponse {
        @JsonProperty("REC")
        private Record rec;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class AccountCreateRequest {
        private String accountTypeUniqueNo;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class AccountCreateResponse {
        @JsonProperty("REC")
        private AccountRecord rec;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class AccountRecord {
        private String bankCode;
        private String accountNo;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class DepositRequest {
        private String accountNo;
        private Long transactionBalance;
        private String transactionSummary;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class DepositResponse {
        @JsonProperty("REC")
        private DepositRecord rec;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class DepositRecord {
        private String transactionUniqueNo;
        private String transactionDate;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class BalanceRequest {
        private String accountNo;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class BalanceResponse {
        @JsonProperty("REC")
        private BalanceRecord rec;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class BalanceRecord {
        private String accountNo;
        private Long accountBalance;
        private Long availableBalance;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class ListResponse {
        @JsonProperty("Header")
        private SsafyHeader responseHeader;
        
        @JsonProperty("REC")
        private List<Record> recList;
    }

    @Getter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class Record {
        private String accountTypeUniqueNo;
        private String bankCode;
        private String bankName;
        private String accountTypeCode;
        private String accountTypeName;
        private String accountName;
        private String accountDescription;
        private String accountType;
    }
}
