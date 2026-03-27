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

    @Override
    public SettlementResultItem process(Transaction transaction) throws Exception {
        log.info(">>>> Processing Transaction ID: {}", transaction.getId());

        // 1. 정책 위반 체크
        Long employeeDeptId = transaction.getRequest().getEmployee().getDepartment().getId();
        Long amount = transaction.getAmount();
        Long requestedTotalAmount = transaction.getRequest().getTotalAmount();
        Boolean isPersonal = transaction.getIsPersonal();

        boolean isViolation = false;
        StringBuilder violationDesc = new StringBuilder();

        // 1-1. 개인 카드/사적 사용 여부 판단
        // isPersonal == true인 경우 할당량 초과 등으로 인한 정상적인 우회 결제로 간주하여 정책 위반에서 제외
        if (Boolean.TRUE.equals(isPersonal)) {
            log.info(">>>> Transaction {} is marked as Personal. Skipping policy violation checks.",
                    transaction.getId());
        } else {
            // 1-2. 부서 불일치 감지 (법인 카드 사용 시에만 체크)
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
                // 현재 요청(Request)에 대해 이미 정산된 '법인' 결제 금액 합계 조회
                Long alreadySettledAmount = transactionRepository
                        .sumSettledCorporateAmountByRequestId(transaction.getRequest().getId());
                long totalIncludingCurrent = alreadySettledAmount + amount;

                if (totalIncludingCurrent > requestedTotalAmount) {
                    isViolation = true;
                    violationDesc.append(String.format("법인카드 누적 결제 금액 한도 초과 (기정산: %d, 현재: %d, 한도: %d) ",
                            alreadySettledAmount, amount, requestedTotalAmount));
                }
            }
        }

        String violationReason = null;
        if (isViolation) {
            violationReason = violationDesc.toString().trim();
            log.warn("!!!! Policy Violation: {}", violationReason);
        }

        // 2. 정책 위반 확정 처리
        if (isViolation) {
            transaction.setStatus(TransactionStatus.SETTLED_VIOLATION);

            // fds_log에 기록
            // FdsLog fdsLog = new FdsLog();
            // fdsLog.setTransaction(transaction);
            // fdsLog.setEmployee(transaction.getRequest().getEmployee());
            // fdsLog.setDetectionType(FdsDetectionType.THRESHOLD);
            // fdsLog.setSeverity(FdsSeverity.MEDIUM);
            // fdsLog.setDescription(violationDesc.toString().trim());
            // fdsLog.setAmount(transaction.getAmount());
            // fds_logRepository.save(fdsLog);
        } else {
            transaction.setStatus(TransactionStatus.SETTLED);
        }

        transaction.setSettledAt(LocalDateTime.now());
        return new SettlementResultItem(transaction, violationReason, transaction.getSettledAt());
    }
}
