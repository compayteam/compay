package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.card.entity.Card;
import com.b108.compay.domain.card.entity.CardStatus;
import com.b108.compay.domain.card.repository.CardRepository;
import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.payment.dto.*;
import com.b108.compay.domain.payment.entity.*;
import com.b108.compay.domain.payment.repository.*;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import com.b108.compay.global.exception.FdsBlockedException;
import com.b108.compay.global.external.fds.AiFdsClient;
import com.b108.compay.domain.member.dto.SsafyCardDto;
import com.b108.compay.domain.member.service.SsafyCardService;
import com.b108.compay.domain.member.service.SsafyMemberService;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentQrService paymentQrService;
    private final PaymentRequestRepository paymentRequestRepository;
    private final TransactionRepository transactionRepository;
    private final SpendingLimitRepository spendingLimitRepository;
    private final MerchantRepository merchantRepository;
    private final CardRepository cardRepository;
    private final CategoryRepository categoryRepository;
    private final EmployeeRepository employeeRepository;
    private final AiFdsClient aiFdsClient;
    private final SsafyMemberService ssafyMemberService;
    private final SsafyCardService ssafyCardService;
    private final FdsLogRepository fdsLogRepository;
    private final PaymentRuleEngine paymentRuleEngine;
    private final PaymentOutboxRepository paymentOutboxRepository;
    private final ObjectMapper objectMapper;

    // POS 결제 요청 처리 (QR 스캔 시)
    public PosPaymentResponseDto requestPaymentByPos(PosPaymentRequestDto dto) {
        // 1. qr 코드를 인식하여 결제 로직이 시작되면 바로 PENDING 상태로 request 테이블에 insert 한다. (별도 트랜잭션)
        PaymentRequest request = createInitialRequest(dto);

        try {
            // 2. 이상 결제 탐지 로직 (FDS)
            String fdsResult = performFdsCheck(request, dto.getQrId());

            // 이상 결제 감지 시 로그 기록
            if ("BLOCK".equals(fdsResult) || "REQUIRES_ADDITIONAL_AUTH".equals(fdsResult)) {
                logToFds(request, request.getEmployeeId(), fdsResult);
            }

            // 3. BLOCK인 경우 CANCELED 상태로 업데이트 및 is_fds_flagged 활성화 후 종료
            if ("BLOCK".equals(fdsResult)) {
                updateRequestBlock(request.getId());
                throw new FdsBlockedException();
            }

            // 4. REQUIRES_ADDITIONAL_AUTH인 경우 flagged 처리
            boolean isRequiresAdditionalAuth = "REQUIRES_ADDITIONAL_AUTH".equals(fdsResult);
            if (isRequiresAdditionalAuth) {
                updateRequestFdsFlag(request.getId());
                return new PosPaymentResponseDto(request.getId(), true);
            }

            // 5. PASS인 경우 실제 결제 진행
            // (잔액 검증 로직은 createPendingTransactions 내부에 포함되어 있음)
            createPendingTransactions(request, request.getEmployeeId());
            processCardPayments(request, request.getEmployeeId());

            return new PosPaymentResponseDto(request.getId(), false);

        } catch (FdsBlockedException e) {
            throw e;
        } catch (Exception e) {
            log.error("Payment processing failed for request {}: {}", request.getId(), e.getMessage());
            updateRequestStatus(request.getId(), RequestStatus.CANCELED);
            throw e;
        }
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public PaymentRequest createInitialRequest(PosPaymentRequestDto dto) {
        Long employeeId = paymentQrService.getEmployeeIdFromQr(dto.getQrId());
        Merchant merchant = merchantRepository.findById(dto.getMerchantId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_PARAMETER));

        PaymentRequest request = new PaymentRequest(
                employeeId,
                merchant.getId(),
                1L, // MVP: 식대
                dto.getAmount());
        return paymentRequestRepository.save(request);
    }

//        // Rule Engine Check (요청 시점)
//        RuleResult ruleResult = paymentRuleEngine.evaluateAtRequest(
//                dto.getAmount(),
//                dto.getMccCode(),
//                String.valueOf(dto.getMerchantId()),
//                null, null, null, null, null
//        );
//
//        boolean isFdsFlagged = false;
//        if (ruleResult == RuleResult.BLOCK) {
//            throw new CustomException(ErrorCode.FORBIDDEN); // 강제 거절
//        } else if (ruleResult == RuleResult.REQUIRES_ADDITIONAL_AUTH) {
//            request.flagFds();
//            isFdsFlagged = true;
//        }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void updateRequestStatus(Long requestId, RequestStatus status) {
        PaymentRequest request = paymentRequestRepository.findById(requestId).orElseThrow();
        if (status == RequestStatus.CANCELED) {
            request.cancel();
        } else if (status == RequestStatus.COMPLETED) {
            request.complete();
        }
        paymentRequestRepository.save(request);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void updateRequestFdsFlag(Long requestId) {
        PaymentRequest request = paymentRequestRepository.findById(requestId).orElseThrow();
        request.flagFds();
        paymentRequestRepository.save(request);
    }

    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void updateRequestBlock(Long requestId) {
        PaymentRequest request = paymentRequestRepository.findById(requestId).orElseThrow();
        request.block();
        paymentRequestRepository.save(request);
    }

    private String performFdsCheck(PaymentRequest request, String qrId) {
        FdsCheckResponseDto fdsResponse = aiFdsClient.checkRule(
                FdsCheckRequestDto.builder()
                        .body(FdsCheckRequestDto.Body.builder()
                                .employeeId(request.getEmployeeId())
                                .qrId(qrId)
                                .merchantId(request.getMerchantId())
                                .amount(request.getTotalAmount())
                                .approvedAt(LocalDateTime.now().toString())
                                .paymentMethod("QR")
                                .currency("KRW")
                                .build())
                        .build()
        );
        return (fdsResponse != null && fdsResponse.getData() != null) ? fdsResponse.getData().getResult() : "PASS";
    }

    private void logToFds(PaymentRequest request, Long employeeId, String fdsResult) {
        // FDS 로그 기록 (transactionId 없이 requestId로 기록)
        fdsLogRepository.save(FdsLog.builder()
                .requestId(request.getId())
                .employeeId(employeeId)
                .detectionType(FdsDetectionType.BLOCKED_MCC) // TODO: 실제 타입 매핑
                .severity(FdsSeverity.HIGH)
                .amount(request.getTotalAmount())
                .description("FDS " + fdsResult + " detected at merchant " + request.getMerchantId())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .build());
    }

    private void createPendingTransactions(PaymentRequest request, Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        SpendingLimit limit = spendingLimitRepository
                .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));

        Long amountToPay = request.getTotalAmount();
        Long remainingDaily = Math.max(0L, limit.getDailyLimit() - limit.getDailyUsed());

        // 법인카드 조회 (현재 사용자의 부서 번호와 일치하는 카드)
        Card corporateCard = cardRepository.findFirstByDepartmentIdAndEmployeeIdIsNull(employee.getDepartmentId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));

        // 개인카드 조회 (현재 사용자의 개인 카드)
        List<Card> personalCards = cardRepository.findByEmployeeIdAndDepartmentIdIsNull(employeeId);
        Card personalCard = personalCards.isEmpty() ? null : personalCards.get(0);

        List<Transaction> transactions = new ArrayList<>();
        if (remainingDaily >= amountToPay) {
            transactions.add(Transaction.builder()
                    .requestId(request.getId())
                    .cardId(corporateCard.getId())
                    .amount(amountToPay)
                    .status(TransactionStatus.PENDING)
                    .isPersonal(false)
                    .build());
        } else {
            if (remainingDaily > 0) {
                transactions.add(Transaction.builder()
                        .requestId(request.getId())
                        .cardId(corporateCard.getId())
                        .amount(remainingDaily)
                        .status(TransactionStatus.PENDING)
                        .isPersonal(false)
                        .build());
                amountToPay -= remainingDaily;
            }
            if (personalCard == null) throw new CustomException(ErrorCode.CONSENT_REQUIRED);
            transactions.add(Transaction.builder()
                    .requestId(request.getId())
                    .cardId(personalCard.getId())
                    .amount(amountToPay)
                    .status(TransactionStatus.PENDING)
                    .isPersonal(true)
                    .build());
        }
        transactionRepository.saveAll(transactions);
    }

    private void processCardPayments(PaymentRequest request, Long employeeId) {
        List<Transaction> transactions = transactionRepository.findByRequestId(request.getId());
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        // 가맹점 정보 조회
        Merchant merchant = merchantRepository.findById(request.getMerchantId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_PARAMETER));

        // 기존 요청 상태를 COMPLETED로 변경 (Update)
        request.complete();
        paymentRequestRepository.save(request);

        List<Transaction> completedTransactions = new ArrayList<>();
        try {
            for (Transaction tx : transactions) {
                Card card = cardRepository.findById(tx.getCardId())
                        .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CARD_INFO));

                // 법인카드는 관리자 이메일, 개인카드는 사용자 이메일 사용
                String email = tx.getIsPersonal() ? employee.getEmail() : "compay@compay.com";
                String userKey = ssafyMemberService.searchMember(email).getUserKey();

                // 실제 카드 결제 요청
                SsafyCardDto.TransactionRecord record = ssafyCardService.payCard(userKey, card.getCardNumberEnc(), card.getCvcEnc(), merchant.getId().toString(), tx.getAmount());

                // 새로운 COMPLETED 트랜잭션 생성 (동일한 request_id 사용)
                completedTransactions.add(Transaction.createCompletedCopy(tx, request.getId(), record.getTransactionUniqueNo()));
            }
            transactionRepository.saveAll(completedTransactions);

            // 싸피 api로부터 결제 요청에 대한 응답을 받으면(결제가 정상적으로 되면) request 테이블에는 해당 결제건의 데이터를 COMPLETED 상태로 업데이트한다.
            request.complete();
            paymentRequestRepository.save(request);

            // 한도 차감
            SpendingLimit limit = spendingLimitRepository
                    .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                    .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));
            limit.use(request.getTotalAmount());
            spendingLimitRepository.save(limit);

        } catch (Exception e) {
            log.error("SSAFY API payment failed: {}", e.getMessage());
            // 만약 싸피 api 결제 요청이 실패하면 transaction 테이블에는 CANCELLED 상태로 insert, request 테이블에서는 CANCELLED 상태로 업데이트한다.
            for (Transaction tx : transactions) {
                completedTransactions.add(Transaction.builder()
                        .requestId(request.getId())
                        .cardId(tx.getCardId())
                        .amount(tx.getAmount())
                        .status(TransactionStatus.CANCELED)
                        .isPersonal(tx.getIsPersonal())
                        .build());
            }
            transactionRepository.saveAll(completedTransactions);

            request.cancel();
            paymentRequestRepository.save(request);

            throw new CustomException(ErrorCode.SSAFY_Q1000); // 결제 실패 처리
        }
    }

    @Transactional(readOnly = true)
    public BalanceResponseDto getBalances(Long employeeId) {
        List<SpendingLimit> limits = spendingLimitRepository.findByIdEmployeeId(employeeId);

        // 카테고리 이름 매핑을 위해 전체 카테고리 정보 조회
        Map<String, String> categoryMap = new HashMap<>();
        categoryRepository.findAll().forEach(cat -> categoryMap.put(cat.getId(), cat.getName()));

        List<BalanceResponseDto.CategoryBalanceDto> categoryBalances = limits.stream()
                .peek(SpendingLimit::checkAndReset)
                .map(limit -> BalanceResponseDto.CategoryBalanceDto.builder()
                        .category(categoryMap.getOrDefault(limit.getId().getCategoryId(), "알 수 없음"))
                        .dailyLimit(limit.getDailyLimit())
                        .dailyUsed(limit.getDailyUsed())
                        .dailyRemaining(Math.max(0, limit.getDailyLimit() - limit.getDailyUsed()))
                        .monthlyLimit(limit.getMonthlyLimit())
                        .monthlyUsed(limit.getMonthlyUsed())
                        .monthlyRemaining(limit.getRemainingMonthly())
                        .build())
                .toList();

        return BalanceResponseDto.builder()
                .month(LocalDateTime.now().toString().substring(0, 7))
                .categories(categoryBalances)
                .build();
    }

    @Transactional
    public void approvePayment(Long employeeId, PaymentApproveRequestDto dto) {
        PaymentRequest request = paymentRequestRepository.findById(dto.getRequestId())
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        if (!request.getEmployeeId().equals(employeeId)) {
            throw new CustomException(ErrorCode.PAYMENT_AUTH_INVALID);
        }

        // 추가 인증 통과 시 결제 요청 바로 직전에 트랜잭션 생성
        createPendingTransactions(request, employeeId);
        processCardPayments(request, employeeId);
    }

    @Transactional
    public void rejectPayment(Long employeeId, Long requestId) {
        PaymentRequest request = paymentRequestRepository.findById(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        if (!request.getEmployeeId().equals(employeeId)) {
            throw new CustomException(ErrorCode.PAYMENT_AUTH_INVALID);
        }

        request.cancel();
        paymentRequestRepository.save(request);

        // 연결된 트랜잭션들도 CANCELLED로 업데이트 (선택 사항이지만 유관)
        List<Transaction> transactions = transactionRepository.findByRequestId(requestId);
        List<Transaction> canceledTxs = new ArrayList<>();
        for (Transaction tx : transactions) {
            canceledTxs.add(Transaction.builder()
                    .requestId(request.getId())
                    .cardId(tx.getCardId())
                    .amount(tx.getAmount())
                    .status(TransactionStatus.CANCELED)
                    .isPersonal(tx.getIsPersonal())
                    .build());
        }
        transactionRepository.saveAll(canceledTxs);
    }


    // 가맹점 결제 승인 (FDS가 아닌 정상 결제)
    @Transactional(noRollbackFor = CustomException.class)
    public void approvePaymentByPos(Long requestId) {
        PaymentRequest request = paymentRequestRepository.findById(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        if (request.getIsFdsFlagged()) {
            throw new CustomException(ErrorCode.FORBIDDEN);
        }

        processCardPayments(request, request.getEmployeeId());
    }

    @Transactional(readOnly = true)
    public PaymentPendingResponseDto getPendingAuthPayment(Long employeeId) {
        PaymentRequest request = paymentRequestRepository
                .findTopByEmployeeIdAndStatusAndIsFdsFlaggedOrderByIdDesc(employeeId, RequestStatus.PENDING, true)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        Merchant merchant = merchantRepository.findById(request.getMerchantId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_PARAMETER));

        return PaymentPendingResponseDto.builder()
                .requestId(request.getId())
                .merchantName(merchant.getName())
                .amount(request.getTotalAmount())
                .build();
    }

    /**
     * 결제 취소 요청 (Phase 1: Producer Logic)
     * Transaction 상태를 CANCEL_PENDING으로 변경하고 Outbox에 이벤트를 저장한다.
     * 카프카 전송은 절대 여기서 수행하지 않는다.
     */
    @Transactional
    public void cancelPayment(Long transactionId) {
        // 1. Transaction 조회
        Transaction transaction = transactionRepository.findById(transactionId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        // 이미 취소된 경우
        if (transaction.getStatus() == TransactionStatus.CANCELED
                || transaction.getStatus() == TransactionStatus.CANCEL_PENDING) {
            throw new CustomException(ErrorCode.PAYMENT_ALREADY_CANCELED);
        }

        // 2. 상태를 CANCEL_PENDING으로 변경 (Dirty Checking)
        transaction.changeStatus(TransactionStatus.CANCEL_PENDING);

        // 3. Card 정보 조회하여 PaymentCancelEventDto 생성
        Card card = cardRepository.findById(transaction.getCardId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CARD_INFO));

        PaymentCancelEventDto eventDto = PaymentCancelEventDto.builder()
                .transactionId(transaction.getId())
                .cardNo(card.getCardNumberEnc())
                .cvc(card.getCvcEnc())
                .transactionUniqueNo(transaction.getTransactionUniqueNo())
                .build();

        // 4. JSON 직렬화 후 Outbox 저장
        try {
            String payload = objectMapper.writeValueAsString(eventDto);

            PaymentOutbox outbox = PaymentOutbox.builder()
                    .transactionId(transaction.getId())
                    .topic("payment-cancel-topic")
                    .payload(payload)
                    .build();

            paymentOutboxRepository.save(outbox);
            log.info("[PaymentService] 결제 취소 Outbox 저장 완료 - transactionId: {}", transactionId);

        } catch (JsonProcessingException e) {
            log.error("[PaymentService] PaymentCancelEventDto JSON 변환 실패", e);
            throw new CustomException(ErrorCode.PAYMENT_CANCEL_FAILED);
        }
    }
}
