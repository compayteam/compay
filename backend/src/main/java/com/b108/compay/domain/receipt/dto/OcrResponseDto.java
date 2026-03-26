package com.b108.compay.domain.receipt.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;
import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
public class OcrResponseDto {
    private String status;
    
    @JsonProperty("log_data")
    private LogData logData;
    
    @JsonProperty("ai_data")
    private AiData aiData;

    @Getter
    @Setter
    public static class LogData {
        @JsonProperty("merchant_name")
        private String merchantName;
        @JsonProperty("receipt_total_amount")
        private Integer receiptTotalAmount;
        @JsonProperty("payment_amount")
        private Integer paymentAmount;
        @JsonProperty("access_date")
        private String accessDate;
        @JsonProperty("access_num")
        private String accessNum;
        @JsonProperty("card_last4")
        private String cardLast4;
        private String location;
        private List<Map<String, Object>> items;
        @JsonProperty("raw_text")
        private String rawText;
    }

    @Getter
    @Setter
    public static class AiData {
        @JsonProperty("merchant_name")
        private String merchantName;
        @JsonProperty("receipt_total_amount")
        private Integer receiptTotalAmount;
        @JsonProperty("payment_amount")
        private Integer paymentAmount;
        @JsonProperty("access_date")
        private String accessDate;
        @JsonProperty("access_num")
        private String accessNum;
        @JsonProperty("card_last4")
        private String cardLast4;
        private String location;
    }
}
