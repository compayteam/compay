package com.b108.compay.domain.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FdsCheckRequestDto {
    private Body body;

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Body {
        private Long employeeId;
        private Long cardId;
        private String qrId;
        private Long merchantId;
        private Long amount;
        private String currency;
        private Integer mccId;
        private String paymentMethod;
        private String terminalId;
        private String approvedAt;
        private Location location;
    }

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Location {
        private Double latitude;
        private Double longitude;
    }
}
