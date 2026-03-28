package com.b108.compay.domain.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

/**
 * Outbox payload 및 카프카 메시지 본문 DTO.
 * 외부 SSAFY API 호출에 필요한 원본 데이터를 포함.
 */
@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentCancelEventDto {

    private Long transactionId;
    private String cardNo;
    private String cvc;
    private Long transactionUniqueNo;
    private String userKey;
}
