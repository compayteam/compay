package com.compay.batch.job;

import com.compay.batch.domain.*;
import com.compay.batch.job.SettlementResultItem;
import com.compay.batch.repository.FdsLogRepository;
import com.compay.batch.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class SettlementProcessor implements ItemProcessor<Transaction, SettlementResultItem> {

    private final FdsLogRepository fds_logRepository;
    private final TransactionRepository transactionRepository;
    private final com.compay.batch.repository.ReceiptRepository receiptRepository;

    @Override
    public SettlementResultItem process(Transaction transaction) throws Exception {
        log.info(">>>> Processor: Handling Transaction ID: {}, Status: {}, ApprovedAt: {}", 
                transaction.getId(), transaction.getStatus(), transaction.getApprovedAt());

        // 1. 정책 위반 체크
        Request request = transaction.getRequest();
        Long employeeDeptId = request.getEmployee().getDepartment().getId();
        Long amount = transaction.getAmount();
        Long requestedTotalAmount = request.getTotalAmount();
        Boolean isPersonal = transaction.getIsPersonal();

        boolean isViolation = false;
        StringBuilder violationDesc = new StringBuilder();

        // 1-1. 개인 카드/사적 사용 여부 판단
        if (Boolean.TRUE.equals(isPersonal)) {
            log.info(">>>> Transaction {} is marked as Personal. Skipping policy violation checks.",
                    transaction.getId());
        } else {
            // 1-2. 부서 불일치 감지
            if (transaction.getCard() != null && transaction.getCard().getDepartment() != null) {
                Long cardDeptId = transaction.getCard().getDepartment().getId();
                if (!employeeDeptId.equals(cardDeptId)) {
                    isViolation = true;
                    violationDesc.append(String.format("부서 불일치 감지 (사원부서: %d, 카드부서: %d) ", employeeDeptId, cardDeptId));
                }
            } else {
                isViolation = true;
                violationDesc.append("법인카드 정보 누락 ");
            }

            // 1-3. 누적 합계 한도 초과 감지
            if (amount != null && requestedTotalAmount != null) {
                Long alreadySettledAmount = transactionRepository
                        .sumSettledCorporateAmountByRequestId(request.getId());
                long totalIncludingCurrent = alreadySettledAmount + amount;

                if (totalIncludingCurrent > requestedTotalAmount) {
                    isViolation = true;
                    violationDesc.append(String.format("법인카드 누적 결제 금액 한도 초과 (기정산: %d, 현재: %d, 한도: %d) ",
                            alreadySettledAmount, amount, requestedTotalAmount));
                }
            }

            // 1-4. OCR 영수증 금액 검증 (영수증 총액 vs 요청 총액)
            java.util.List<com.compay.batch.domain.Receipt> receipts = receiptRepository.findByRequestId(request.getId());
            if (receipts == null || receipts.isEmpty()) {
                // OCR이 완료된 상태(APPROVED)임에도 영수증이 없는 경우 위반으로 처리할지 결정 필요
                // 여기서는 "영수증 미제출"을 가정하지 않기로 했으나(Rule), 로직상 체크는 수행
                log.info(">>>> No receipts found for request ID: {}", request.getId());
            } else {
                long totalReceiptAmount = receipts.stream()
                        .mapToLong(r -> r.getReceiptTotalAmount() != null ? r.getReceiptTotalAmount() : 0L)
                        .sum();
                
                if (requestedTotalAmount != null && totalReceiptAmount != requestedTotalAmount) {
                    isViolation = true;
                    violationDesc.append(String.format("OCR 영수증 금액 불일치 (영수증합계: %d, 요청총액: %d) ", 
                            totalReceiptAmount, requestedTotalAmount));
                }
            }
        }

        String violationReason = null;
        if (isViolation) {
            violationReason = violationDesc.toString().trim();
            log.warn("!!!! Policy Violation: {}", violationReason);
        }

        // 2. 정책 위반 확정 처리 (데이터만 생성, 트랜잭션 상태는 변경하지 않음)
        TransactionStatus targetStatus = isViolation ? TransactionStatus.SETTLED_VIOLATION : TransactionStatus.SETTLED;

        transaction.setSettledAt(LocalDateTime.now());
        return new SettlementResultItem(transaction, targetStatus, violationReason, transaction.getSettledAt());
    }
}
