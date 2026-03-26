package com.b108.compay.domain.payment.repository;

import java.time.Instant;

public interface PaymentDetailProjection {
    Long getRequestId();
    Long getMerchantId();
    String getMerchantName();
    String getMccId();
    
    Long getEmployeeId();
    String getEmployeeName();
    Long getEmployeeDepartmentId();
    
    Long getTransactionId();
    Long getAmount();
    String getStatus();
    Instant getApprovedAt();
    
    Long getReceiptId();
    String getOcrRawData();

    Boolean getIsPersonal();
}
