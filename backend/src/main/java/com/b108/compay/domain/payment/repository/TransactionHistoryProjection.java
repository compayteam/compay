package com.b108.compay.domain.payment.repository;

import java.time.Instant;

public interface TransactionHistoryProjection {
    Long getTransactionId();
    String getMerchantName();
    Long getAmount();
    String getStatus();
    String getCategoryName();
    Instant getApprovedAt();
}
