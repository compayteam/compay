package com.b108.compay.domain.payment.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Getter;

import java.time.OffsetDateTime;
import java.util.List;

@Getter
@Builder
public class PaymentHistoryListResponseDto {

    private List<TransactionItemDto> content;
    private int page;
    private int size;

    @JsonProperty("total_elements")
    private long totalElements;

    @JsonProperty("total_pages")
    private int totalPages;

    @Getter
    @Builder
    public static class TransactionItemDto {

        @JsonFormat(shape = JsonFormat.Shape.STRING)
        @JsonProperty("request_id")
        private Long requestId;

        @JsonProperty("merchant_name")
        private String merchantName;

        @JsonProperty("category_name")
        private String categoryName;

        private Long amount;

        private String status;

        @JsonFormat(shape = JsonFormat.Shape.STRING)
        @JsonProperty("corp_transaction_id")
        private Long corpTransactionId;

        @JsonFormat(shape = JsonFormat.Shape.STRING)
        @JsonProperty("personal_transaction_id")
        private Long personalTransactionId;

        @JsonProperty("approved_at")
        private OffsetDateTime approvedAt;

        @JsonProperty("is_fds_flagged")
        private Boolean isFdsFlagged;

        @JsonProperty("is_receipt_required")
        private Boolean isReceiptRequired;
    }
}
