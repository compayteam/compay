package com.compay.batch.domain;

public enum TransactionStatus {
    PENDING,
    APPROVED,
    COMPLETED, // 결제만 완료된 경우
    CONFIRMED, // 배치가 처리하기 전 확정된 상태
    SETTLED, // 배치가 처리를 완료한 상태
    SETTLED_VIOLATION, // 정산은 되었으나 정책 위반이 발견된 상태
    REJECTED,
    CANCELED
}
