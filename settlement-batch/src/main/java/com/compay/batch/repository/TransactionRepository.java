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
}
