package com.b108.compay.domain.payment.repository;

import com.b108.compay.domain.payment.entity.Transaction;
import com.b108.compay.domain.payment.entity.TransactionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import software.amazon.awssdk.services.s3.model.ObjectPart;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TransactionRepository extends JpaRepository<Transaction, Long> {

  List<Transaction> findByRequestId(Long requestId);

  @Query(value = """
        SELECT
          r.request_id AS requestId,
          m.merchant_id AS merchantId,
          m.name AS merchantName,
          m.mcc_id AS mccId,
          e.employee_id AS employeeId,
          e.name AS employeeName,
          e.department_id AS employeeDepartmentId,
          t.transaction_id AS transactionId,
          t.amount AS amount,
          t.status AS status,
          t.approved_at AS approvedAt,
          rc.receipt_id AS receiptId,
          rc.ocr_raw_data AS ocrRawData,
          t.is_personal AS isPersonal
        FROM transaction t
        JOIN request r ON t.request_id = r.request_id
        JOIN merchant m ON r.merchant_id = m.merchant_id
        JOIN employee e ON r.employee_id = e.employee_id
        LEFT JOIN receipt rc ON r.request_id = rc.request_id
        WHERE t.transaction_id IN :transactionIds
        """, nativeQuery = true)
  List<PaymentDetailProjection> findPaymentDetailByIds(@Param("transactionIds") List<Long> transactionIds);

  @Query(value = """
        SELECT COUNT(t.transaction_id)
        FROM transaction t
        JOIN request r ON t.request_id = r.request_id
        WHERE r.employee_id = :employeeId
          AND t.card_id = :cardId
          AND t.created_at >= :since
        """, nativeQuery = true)
  long countRecentByEmployeeAndCard(
          @Param("employeeId") Long employeeId,
          @Param("cardId") Long cardId,
          @Param("since") LocalDateTime since
  );

  @Query(value = """
        SELECT COUNT(t.transaction_id)
        FROM transaction t
        JOIN request r ON t.request_id = r.request_id
        WHERE r.employee_id = :employeeId
          AND t.card_id = :cardId
          AND t.amount = :amount
          AND t.created_at >= :since
        """, nativeQuery = true)
  long countRecentSameAmountByEmployeeAndCard(
          @Param("employeeId") Long employeeId,
          @Param("cardId") Long cardId,
          @Param("amount") Long amount,
          @Param("since") LocalDateTime since
  );

  @Query(value = """
        SELECT 
          r.location_latitude AS latitude, 
          r.location_longitude AS longitude, 
          t.approved_at AS approvedAt
        FROM transaction t
        JOIN request r ON t.request_id = r.request_id
        WHERE r.employee_id = :employeeId
          AND (t.status = 'APPROVED' OR t.status = 'COMPLETED')
        ORDER BY t.approved_at DESC
        LIMIT 1
        """, nativeQuery = true)
  Optional<LastLocationProjection> findLastLocationByEmployeeId(@Param("employeeId") Long employeeId);

  @Query(value = """
        SELECT *
        from transaction
        where request_id = :requestID
        and (status = 'COMPLETED')
        """, nativeQuery = true)
  List<Transaction> findCompletedTransactions(@Param("requestID") Long requestID);

  boolean existsByRequestIdAndCardIdAndStatus(Long requestId, Long cardId, TransactionStatus status);
}