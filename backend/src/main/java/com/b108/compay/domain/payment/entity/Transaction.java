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
import java.time.ZoneId;
import java.time.ZonedDateTime;
import com.github.f4b6a3.tsid.TsidCreator;
import org.springframework.data.domain.Persistable;

@Entity
@Table(name = "transaction")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Transaction implements Persistable<Long> {

    @Id
    @Column(name = "transaction_id")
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

    @Column(name = "transaction_unique_no")
    private Long transactionUniqueNo;

    @Builder
    public Transaction(Long requestId, Long cardId, Long amount, TransactionStatus status, Boolean isPersonal, Long transactionUniqueNo) {
        this.requestId = requestId;
        this.cardId = cardId;
        this.amount = amount;
        this.status = status != null ? status : TransactionStatus.PENDING;
        this.isPersonal = isPersonal != null ? isPersonal : false;
        this.transactionUniqueNo = transactionUniqueNo;
        if (this.status == TransactionStatus.APPROVED || this.status == TransactionStatus.COMPLETED) {
            this.approvedAt = ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime();
        }
    }

    public void approve() {
        this.status = TransactionStatus.APPROVED;
        this.approvedAt = ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime();
    }

    public static Transaction createCompletedCopy(Transaction pendingTx, Long newRequestId, Long transactionUniqueNo) {
        return Transaction.builder()
                .requestId(newRequestId)
                .cardId(pendingTx.getCardId())
                .amount(pendingTx.getAmount())
                .status(TransactionStatus.COMPLETED)
                .isPersonal(pendingTx.getIsPersonal())
                .transactionUniqueNo(transactionUniqueNo)
                .build();
    }

    public Transaction createApprovedCopy() {
        return Transaction.builder()
                .requestId(this.requestId)
                .cardId(this.cardId)
                .amount(this.amount)
                .status(TransactionStatus.APPROVED) // 상태만 변경!
                .isPersonal(this.isPersonal)
                .build();
    }

    @Transient
    private boolean isNew = true;

    @Override
    public boolean isNew() {
        return isNew;
    }

    @PrePersist
    public void prePersist() {
        if (this.id == null) {
            this.id = TsidCreator.getTsid().toLong();
        }
        this.isNew = false;
    }

    @PostLoad
    public void postLoad() {
        this.isNew = false;
    }

    public void changeStatus(TransactionStatus status) {
        this.status = status;
    }
}
