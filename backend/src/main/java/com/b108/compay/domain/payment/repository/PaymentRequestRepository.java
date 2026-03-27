package com.b108.compay.domain.payment.repository;

import com.b108.compay.domain.payment.entity.PaymentRequest;
import com.b108.compay.domain.payment.entity.RequestStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.OffsetDateTime;
import java.util.Optional;

@Repository
public interface PaymentRequestRepository extends JpaRepository<PaymentRequest, Long> {

    Optional<PaymentRequest> findTopByEmployeeIdAndStatusAndIsFdsFlaggedOrderByIdDesc(Long employeeId, RequestStatus status, Boolean isFdsFlagged);

    @Modifying
    @Query("UPDATE PaymentRequest p SET p.isFdsFlagged = true WHERE p.id = :requestId")
    void markAsFdsFlagged(@Param("requestId") Long requestId);

    @Query(value = """
            WITH RequestAgg AS (                                                                  -- 1단계: Request 기준으로 Transaction 데이터를 미리 집계
              SELECT
                  r.request_id,
                  r.merchant_id,
                  r.category_id,
                  r.total_amount,
                  r.status,
                  MAX(CASE WHEN t.is_personal = false THEN t.transaction_id END) AS corp_transaction_id,
                  MAX(CASE WHEN t.is_personal = true  THEN t.transaction_id END) AS personal_transaction_id,
                  MAX(t.approved_at) AS max_approved_at,
                  r.is_fds_flagged
              FROM request AS r
                       LEFT JOIN transaction AS t ON r.request_id = t.request_id
              WHERE r.employee_id = :employeeId
                AND r.status = 'COMPLETED'
              GROUP BY r.request_id, r.category_id
          )
          -- 2단계: 집계된 가상 테이블을 바탕으로 필터링 및 조인 수행
          SELECT
              ra.request_id AS requestId,
              m.name AS merchantName,
              c.name AS categoryName,
              ra.total_amount AS amount,
              ra.status AS status,
              ra.corp_transaction_id as corpTransactionId,
              ra.personal_transaction_id as personalTransactionId,
              ra.max_approved_at AS approvedAt,
              ra.is_fds_flagged,
              CASE
                  WHEN rc.receipt_id IS NULL THEN true
                  ELSE false
              END AS is_receipt_required
          FROM RequestAgg ra
                   JOIN merchant AS m ON ra.merchant_id = m.merchant_id
                   JOIN category AS c ON ra.category_id = c.category_id
                   left join receipt as rc on rc.request_id = ra.request_id
          WHERE (CAST(:from AS timestamptz) IS NULL OR ra.max_approved_at >= CAST(:from AS timestamptz))
            AND (CAST(:to   AS timestamptz) IS NULL OR ra.max_approved_at <= CAST(:to   AS timestamptz))
            AND (:categoryId IS NULL OR :categoryId = '' OR ra.category_id = CAST(:categoryId AS BIGINT))
          ORDER BY ra.max_approved_at DESC;
          """,
            countQuery = """
            SELECT COUNT(*)
            FROM request r
            WHERE r.employee_id = :employeeId
              AND r.status = 'COMPLETED'
            """,
            nativeQuery = true)

    Page<PaymentRequestProjection> findByFilters(
            @Param("employeeId") Long employeeId,
            @Param("from") OffsetDateTime from,
            @Param("to") OffsetDateTime to,
            @Param("categoryId") String categoryId,
            Pageable pageable
    );
}
