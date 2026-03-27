package com.b108.compay.domain.payment.repository;

import java.time.Instant;

public interface PaymentRequestProjection {
    Long getRequestId();
    String getMerchantName();
    Long getAmount();
    String getStatus();
    String getCategoryName();
    Instant getApprovedAt();
    Long getCorpTransactionId();
    Long getPersonalTransactionId();
    Boolean getIsFdsFlagged();
    Boolean getIsReceiptRequired();
}
