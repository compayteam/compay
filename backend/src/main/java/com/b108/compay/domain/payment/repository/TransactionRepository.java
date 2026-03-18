package com.b108.compay.domain.payment.repository;

import com.b108.compay.domain.payment.entity.Transaction;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.OffsetDateTime;
import java.util.List;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

    @Query(value = """
            SELECT
                t.transaction_id   AS transactionId,
                m.name             AS merchantName,
                t.amount           AS amount,
                t.status           AS status,
                cat.name           AS categoryName,
                t.approved_at      AS approvedAt
            FROM transaction t
            JOIN card            c   ON t.card_id    = c.card_id
            LEFT JOIN request    r   ON t.request_id = r.request_id
            LEFT JOIN merchant   m   ON r.merchant_id = m.merchant_id
            LEFT JOIN category   cat ON r.category_id = cat.category_id
            WHERE r.employee_id = :employeeId
              AND t.status      = 'APPROVED'
              AND (CAST(:from AS timestamptz)     IS NULL OR t.approved_at >= CAST(:from AS timestamptz))
              AND (CAST(:to   AS timestamptz)     IS NULL OR t.approved_at <= CAST(:to   AS timestamptz))
              AND (CAST(:categoryId AS bigint) IS NULL OR r.category_id = CAST(:categoryId AS bigint))
            ORDER BY t.approved_at DESC
            """,
            countQuery = """
            SELECT COUNT(*)
            FROM transaction t
            JOIN card         c ON t.card_id    = c.card_id
            LEFT JOIN request r ON t.request_id = r.request_id
            WHERE c.employee_id = :employeeId
              AND t.status      = 'APPROVED'
              AND (CAST(:from AS timestamptz)     IS NULL OR t.approved_at >= CAST(:from AS timestamptz))
              AND (CAST(:to   AS timestamptz)     IS NULL OR t.approved_at <= CAST(:to   AS timestamptz))
              AND (CAST(:categoryId AS bigint) IS NULL OR r.category_id = CAST(:categoryId AS bigint))
            """,
            nativeQuery = true)
    Page<TransactionHistoryProjection> findByFilters(
            @Param("employeeId") Long employeeId,
            @Param("from") OffsetDateTime from,
            @Param("to") OffsetDateTime to,
            @Param("categoryId") Long categoryId,
            Pageable pageable
    );
    List<Transaction> findByRequestId(Long requestId);
}
