package com.b108.compay.domain.payment.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;

@Entity
@Table(name = "transaction")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Transaction {

    @Id
    @Column(name = "transaction_id")
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "request_id", nullable = false)
    private Long requestId;

    @Column(name = "card_id", nullable = false)
    private Long cardId;

    @Column(nullable = false)
    private Long amount;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(nullable = false)
    private TransactionStatus status = TransactionStatus.PENDING;

    @Column(name = "approved_at")
    private LocalDateTime approvedAt;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "is_personal", nullable = false)
    private Boolean isPersonal = false;

    @Builder
    public Transaction(Long requestId, Long cardId, Long amount, TransactionStatus status, Boolean isPersonal) {
        this.requestId = requestId;
        this.cardId = cardId;
        this.amount = amount;
        this.status = status != null ? status : TransactionStatus.PENDING;
        this.isPersonal = isPersonal != null ? isPersonal : false;
        if (this.status == TransactionStatus.APPROVED || this.status == TransactionStatus.COMPLETED) {
            this.approvedAt = LocalDateTime.now();
        }
    }

    public void approve() {
        this.status = TransactionStatus.APPROVED;
        this.approvedAt = LocalDateTime.now();
    }

    public static Transaction createCompletedCopy(Transaction pendingTx, Long newRequestId) {
        return Transaction.builder()
                .requestId(newRequestId)
                .cardId(pendingTx.getCardId())
                .amount(pendingTx.getAmount())
                .status(TransactionStatus.COMPLETED)
                .isPersonal(pendingTx.getIsPersonal())
                .build();
    }
}
