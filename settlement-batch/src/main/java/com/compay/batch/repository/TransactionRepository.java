package com.compay.batch.repository;

import com.compay.batch.domain.Transaction;
import com.compay.batch.domain.TransactionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    Page<Transaction> findByStatusAndApprovedAtBetween(
            TransactionStatus status, 
            LocalDateTime start, 
            LocalDateTime end, 
            Pageable pageable
    );

    Page<Transaction> findByStatusInAndApprovedAtBetween(
            java.util.Collection<TransactionStatus> statuses,
            LocalDateTime start,
            LocalDateTime end,
            Pageable pageable
    );

    @org.springframework.data.jpa.repository.Query("SELECT COALESCE(SUM(t.amount), 0) FROM Transaction t " +
            "WHERE t.request.id = :requestId AND t.status IN ('SETTLED', 'SETTLED_VIOLATION') " +
            "AND t.isPersonal = false")
    Long sumSettledCorporateAmountByRequestId(@org.springframework.data.repository.query.Param("requestId") Long requestId);
}
