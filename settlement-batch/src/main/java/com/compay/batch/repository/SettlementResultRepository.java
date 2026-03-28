package com.compay.batch.repository;

import com.compay.batch.domain.SettlementResult;
import com.compay.batch.domain.TransactionStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.Collection;

public interface SettlementResultRepository extends JpaRepository<SettlementResult, Long> {
    Page<SettlementResult> findByStatusInAndSettledAtBetween(
            Collection<TransactionStatus> statuses,
            LocalDateTime start,
            LocalDateTime end,
            Pageable pageable
    );

    Page<SettlementResult> findByStatusInAndTransactionApprovedAtBetween(
            Collection<TransactionStatus> statuses,
            LocalDateTime start,
            LocalDateTime end,
            Pageable pageable
    );
}
