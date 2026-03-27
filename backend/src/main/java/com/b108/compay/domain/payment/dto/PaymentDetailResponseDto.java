package com.b108.compay.domain.payment.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Getter;

import java.time.OffsetDateTime;
import java.util.List;

@Getter
@Builder
public class PaymentDetailResponseDto {

    @JsonFormat(shape = JsonFormat.Shape.STRING)
    @JsonProperty("request_id")
    private Long requestId;

    private MerchantDto merchant;
    private List<PaymentDto> payments;
    private EmployeeDto employee;
    private ReceiptDto receipt;

    @Getter
    @Builder
    public static class MerchantDto {
        @JsonFormat(shape = JsonFormat.Shape.STRING)
        @JsonProperty("merchant_id")
        private Long merchantId;

        @JsonProperty("merchant_name")
        private String merchantName;

        @JsonProperty("mcc_id")
        private String mccId;
    }

    @Getter
    @Builder
    public static class PaymentDto {
        @JsonFormat(shape = JsonFormat.Shape.STRING)
        @JsonProperty("transaction_id")
        private Long transactionId;

        private Long amount;
        private String currency;
        private String status;

        @JsonProperty("payment_method")
        private String paymentMethod;

        @JsonProperty("approved_at")
        private OffsetDateTime approvedAt;

        @JsonProperty("is_personal")
        private Boolean isPersonal;
    }

    @Getter
    @Builder
    public static class EmployeeDto {
        @JsonFormat(shape = JsonFormat.Shape.STRING)
        @JsonProperty("employee_id")
        private Long employeeId;

        private String name;
        private String department;
    }

    @Getter
    @Builder
    public static class ReceiptDto {
        @JsonFormat(shape = JsonFormat.Shape.STRING)
        @JsonProperty("receipt_id")
        private Long receiptId;

        private Object items;
    }
}
