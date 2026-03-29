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

import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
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
    private final PaymentOutboxRepository paymentOutboxRepository;
    private final ObjectMapper objectMapper;

    // POS 결제 요청 처리 (QR 스캔 시)
    @Transactional(noRollbackFor = CustomException.class)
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
                                .approvedAt(ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime().toString())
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

        limit.checkAndReset(); // 잔액 계산 전 오늘/이번 달 기준 초기화 수행 (Lazy Reset)

        Long amountToPay = request.getTotalAmount();
        Long remainingDaily = Math.max(0L, limit.getDailyLimit() - limit.getDailyUsed());
        Long remainingMonthly = Math.max(0L, limit.getMonthlyLimit() - limit.getMonthlyUsed());
        
        // 법인카드로 결제 가능한 실제 잔액 (일일 잔량과 월간 잔량 중 최소값)
        Long availableCorporateAmount = Math.min(remainingDaily, remainingMonthly);

        // 법인카드 조회 (현재 사용자의 부서 번호와 일치하는 카드)
        Card corporateCard = cardRepository.findFirstByDepartmentIdAndEmployeeIdIsNull(employee.getDepartmentId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));

        // 개인카드 조회 (현재 사용자의 ACTIVE 상태인 개인 카드)
        Card personalCard = cardRepository.findByEmployeeIdAndDepartmentIdIsNullAndStatus(employeeId, CardStatus.ACTIVE).orElse(null);

        List<Transaction> transactions = new ArrayList<>();
        if (availableCorporateAmount >= amountToPay) {
            transactions.add(Transaction.builder()
                    .requestId(request.getId())
                    .cardId(corporateCard.getId())
                    .amount(amountToPay)
                    .status(TransactionStatus.PENDING)
                    .isPersonal(false)
                    .build());
        } else {
            if (availableCorporateAmount > 0) {
                transactions.add(Transaction.builder()
                        .requestId(request.getId())
                        .cardId(corporateCard.getId())
                        .amount(availableCorporateAmount)
                        .status(TransactionStatus.PENDING)
                        .isPersonal(false)
                        .build());
                amountToPay -= availableCorporateAmount;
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

        List<Transaction> transactionsToSave = new ArrayList<>();
        
        try {
            for (Transaction tx : transactions) {
                Card card = cardRepository.findById(tx.getCardId())
                        .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CARD_INFO));

                // 법인카드는 관리자 이메일, 개인카드는 사용자 이메일 사용
                String email = tx.getIsPersonal() ? employee.getEmail() : "compay@compay.com";
                String userKey = ssafyMemberService.searchMember(email).getUserKey();


                // 결제 취소 테스트용
                // if (tx.getIsPersonal()) {
                //     throw new RuntimeException("🔥강제 에러 발생: 두 번째 결제(개인카드) 실패 시뮬레이션 - 취소 트랜잭션 발동 확인용");
                // }

                // 실제 카드 결제 요청
                SsafyCardDto.TransactionRecord record = ssafyCardService.payCard(userKey, card.getCardNumberEnc(), card.getCvcEnc(), merchant.getId().toString(), tx.getAmount());

                // 새로운 COMPLETED 트랜잭션 생성 (동일한 request_id 사용) 및 즉시 저장
                Transaction completedTx = Transaction.createCompletedCopy(tx, request.getId(), record.getTransactionUniqueNo());
                completedTx = transactionRepository.save(completedTx); // DB에 저장되어 ID(PK)가 발급됨
                transactionsToSave.add(completedTx);

                if(!tx.getIsPersonal()){
                    // 한도 차감 (법인카드 결제 금액만 반영)
                    if (tx.getAmount() > 0) {
                        SpendingLimit limit = spendingLimitRepository
                                .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));
                        limit.use(tx.getAmount());
                        spendingLimitRepository.save(limit);
                    }
                }
            }

            // 싸피 api로부터 결제 요청에 대한 응답을 받으면(결제가 정상적으로 되면) request 테이블에는 해당 결제건의 데이터를 COMPLETED 상태로 업데이트한다.
            request.complete();
            paymentRequestRepository.save(request);

        } catch (Exception e) {
            log.error("SSAFY API payment failed: {}", e.getMessage());

            List<PaymentOutbox> cancelTransactions = new ArrayList<>();
            List<Transaction> compensationLogs = new ArrayList<>();

            for (Transaction successTx : transactionsToSave) {

                Card card = cardRepository.findById(successTx.getCardId())
                        .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CARD_INFO));

                // 실제 외부 API 환불 호출!
                log.warn("부분 결제 실패로 인한 롤백(취소) API 호출! 승인번호: {}", successTx.getTransactionUniqueNo());

                String email = successTx.getIsPersonal() ? employee.getEmail() : "compay@compay.com";
                String userKey = ssafyMemberService.searchMember(email).getUserKey();

                PaymentCancelEventDto cancelEvent = PaymentCancelEventDto.builder()
                        .transactionId(successTx.getId())                    // DB 트랜잭션 PK
                        .cardNo(card.getCardNumberEnc())                     // 암호화된 카드 번호
                        .cvc(card.getCvcEnc())                               // 암호화된 CVC
                        .transactionUniqueNo(successTx.getTransactionUniqueNo()) // SSAFY 승인번호
                        .userKey(userKey)
                        .build();

                String payloadJson = "";

                try{
                    payloadJson = objectMapper.writeValueAsString(cancelEvent);
                } catch (JsonProcessingException ex) {
                    throw new RuntimeException(ex);
                }

                cancelTransactions.add(PaymentOutbox.builder()
                        .transactionId(successTx.getId())
                        .topic("payment-cancel-topic")
                        .payload(payloadJson)
                        .build());

                compensationLogs.add(Transaction.builder()
                        .requestId(successTx.getRequestId())
                        .cardId(successTx.getCardId())
                        .amount(successTx.getAmount())
                        .status(TransactionStatus.CANCEL_PENDING)
                        .isPersonal(successTx.getIsPersonal())
                        .build());
            }

            transactionRepository.saveAll(compensationLogs);
            paymentOutboxRepository.saveAll(cancelTransactions);
            
            request.cancel();
            paymentRequestRepository.save(request);
            
            throw new CustomException(ErrorCode.SSAFY_Q1000); // 결제 실패 처리
        }
    }

    @Transactional(readOnly = true)
    public BalanceResponseDto getBalances(Long employeeId) {
        List<SpendingLimit> limits = spendingLimitRepository.findByIdEmployeeId(employeeId);

        // 카테고리 이름 매핑을 위해 전체 카테고리 정보 조회
        Map<Long, String> categoryMap = new HashMap<>();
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
                .month(ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toString().substring(0, 7))
                .categories(categoryBalances)
                .build();
    }

    @Transactional(noRollbackFor = CustomException.class)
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
}
