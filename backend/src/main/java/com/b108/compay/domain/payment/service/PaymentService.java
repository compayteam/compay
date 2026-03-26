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
import com.b108.compay.domain.member.service.SsafyCardService;
import com.b108.compay.domain.member.service.SsafyMemberService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentQrService paymentQrService;
    private final PaymentRequestRepository paymentRequestRepository;
    private final TransactionRepository transactionRepository;
    private final SpendingLimitRepository spendingLimitRepository;
    private final MerchantCategoryRepository merchantCategoryRepository;
    private final MerchantRepository merchantRepository;
    private final CardRepository cardRepository;
    private final CategoryRepository categoryRepository;
    private final EmployeeRepository employeeRepository;
    private final AiFdsClient aiFdsClient;
    private final SsafyMemberService ssafyMemberService;
    private final SsafyCardService ssafyCardService;

    // POS 결제 요청 처리 (QR 스캔 시)
    @Transactional
    public PosPaymentResponseDto requestPaymentByPos(PosPaymentRequestDto dto) {
        // QR ID에서 사원 정보 추출
        Long employeeId = paymentQrService.getEmployeeIdFromQr(dto.getQrId());

        Merchant merchant = merchantRepository.findById(dto.getMerchantId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_PARAMETER));

        merchantCategoryRepository.findByCode(dto.getMccCode())
                .orElseThrow(() -> new CustomException(ErrorCode.UNSUPPORTED_AUTH_TYPE));

        // MVP 단계: '식대' 카테고리로 고정 (ID: 1)
        String categoryId = "1";

        // FDS Check (AI 서버 연동)
        FdsCheckResponseDto fdsResponse = aiFdsClient.checkRule(
                FdsCheckRequestDto.builder()
                        .body(FdsCheckRequestDto.Body.builder()
                                .employeeId(employeeId)
                                .qrId(dto.getQrId())
                                .merchantId(dto.getMerchantId())
                                .amount(dto.getAmount())
                                .approvedAt(LocalDateTime.now().toString())
                                .paymentMethod("QR")
                                .currency("KRW")
                                .build())
                        .build()
        );

        String fdsResult = (fdsResponse != null && fdsResponse.getData() != null) ? fdsResponse.getData().getResult() : "PASS";

        // 결제 요청(Pending) 생성
        PaymentRequest request = new PaymentRequest(
                employeeId,
                merchant.getId(),
                categoryId,
                dto.getAmount());

        if ("BLOCKED".equals(fdsResult)) {
            request.cancel();
            paymentRequestRepository.save(request);
            throw new FdsBlockedException();
        }

        boolean isFdsFlagged = "SUSPICIOUS".equals(fdsResult);
        if (isFdsFlagged) {
            request.flagFds();
        }

        paymentRequestRepository.save(request);

        // Transaction 선 생성 (PENDING 상태)
        createPendingTransactions(request, employeeId);

        // PASS인 경우 즉시 실제 결제 진행
        if ("PASS".equals(fdsResult)) {
            processCardPayments(request, employeeId);
        }

        return new PosPaymentResponseDto(request.getId(), isFdsFlagged);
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

        // 새로운 COMPLETED 요청 생성 (Immutable/Insert-only)
        PaymentRequest completedRequest = PaymentRequest.createCompletedCopy(request);
        paymentRequestRepository.save(completedRequest);

        List<Transaction> completedTransactions = new ArrayList<>();
        for (Transaction tx : transactions) {
            Card card = cardRepository.findById(tx.getCardId())
                    .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CARD_INFO));

            // 법인카드는 관리자 이메일, 개인카드는 사용자 이메일 사용
            String email = tx.getIsPersonal() ? employee.getEmail() : "test100@compay.com";
            String userKey = ssafyMemberService.searchMember(email).getUserKey();

            // 실제 카드 결제 요청 (가맹점 이름 사용)
            ssafyCardService.payCard(userKey, card.getCardNumberEnc(), "123", merchant.getName(), tx.getAmount());

            // 새로운 COMPLETED 트랜잭션 생성
            completedTransactions.add(Transaction.createCompletedCopy(tx, completedRequest.getId()));
        }
        transactionRepository.saveAll(completedTransactions);

        // 한도 차감
        SpendingLimit limit = spendingLimitRepository
                .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));
        limit.use(request.getTotalAmount());
        spendingLimitRepository.save(limit);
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

        processCardPayments(request, employeeId);
    }

    @Transactional
    public void approvePaymentByPos(Long requestId) {
        PaymentRequest request = paymentRequestRepository.findById(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        if (request.getIsFdsFlagged()) {
            throw new CustomException(ErrorCode.FORBIDDEN);
        }

        executePaymentLogic(request, request.getEmployeeId());
    }

    private void executePaymentLogic(PaymentRequest request, Long employeeId) {
        // 해당 카테고리 잔액 확인
        SpendingLimit limit = spendingLimitRepository
                .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));

        Long amountToPay = request.getTotalAmount();
        Long remainingLimit = limit.getRemainingMonthly();

        // 카드 정보 조회 (임시로 첫 번째 카드들을 각각 법인/개인으로 간주)
        List<Card> cards = cardRepository.findByEmployeeId(employeeId);
        if (cards.isEmpty()) {
            throw new CustomException(ErrorCode.PAYMENT_AUTH_INVALID);
        }

        // 법인카드와 개인카드 구분 로직 필요. (임시로 상위 2장 사용)
        Card corporateCard = cards.get(0);
        Card personalCard = cards.size() > 1 ? cards.get(1) : null;

        // 카드 상태 확인
        if (corporateCard.getStatus() != CardStatus.ACTIVE) {
            throw new CustomException(ErrorCode.INVALID_PASSKEY); // 적절한 '카드가 활성 상태가 아님' 에러 필요
        }

        List<Transaction> transactions = new ArrayList<>();

        if (remainingLimit >= amountToPay) {
            // 전액 법인카드 결제
            transactions.add(Transaction.builder()
                    .requestId(request.getId())
                    .cardId(corporateCard.getId())
                    .amount(amountToPay)
                    .status(TransactionStatus.COMPLETED)
                    .isPersonal(false)
                    .build());
            limit.use(amountToPay);
        } else {
            // 복합 결제 실행
            if (remainingLimit > 0) {
                // 남은 잔액만큼 법인카드 결제
                transactions.add(Transaction.builder()
                        .requestId(request.getId())
                        .cardId(corporateCard.getId())
                        .amount(remainingLimit)
                        .status(TransactionStatus.COMPLETED)
                        .isPersonal(false)
                        .build());
                limit.use(remainingLimit);
                amountToPay -= remainingLimit;
            }

            // 나머지 금액 개인카드 결제
            if (personalCard == null || personalCard.getStatus() != CardStatus.ACTIVE) {
                throw new CustomException(ErrorCode.INVALID_PASSKEY); // 개인카드 없거나 정지 상태
            }

            transactions.add(Transaction.builder()
                    .requestId(request.getId())
                    .cardId(personalCard.getId())
                    .amount(amountToPay)
                    .status(TransactionStatus.COMPLETED)
                    .isPersonal(true)
                    .build());
        }

        transactionRepository.saveAll(transactions);

        // 새로운 COMPLETED 요청 생성 (Immutable/Insert-only)
        PaymentRequest completedRequest = PaymentRequest.createCompletedCopy(request);
        paymentRequestRepository.save(completedRequest);

        List<Transaction> completedTransactions = new ArrayList<>();
        for (Transaction tx : transactions) {
            completedTransactions.add(Transaction.createCompletedCopy(tx, completedRequest.getId()));
        }
        transactionRepository.saveAll(completedTransactions);
    }

    private boolean checkFdsWithAiModel(PosPaymentRequestDto dto, Long employeeId, String categoryId) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            Map<String, Object> transactionData = new HashMap<>();
            transactionData.put("transaction_id", 0);
            transactionData.put("employee_id", employeeId);
            transactionData.put("card_id", 0);
            transactionData.put("merchant_id", dto.getMerchantId());
            transactionData.put("merchant_name", "");
            transactionData.put("amount", dto.getAmount());
            transactionData.put("approved_at", LocalDateTime.now().toString());
            transactionData.put("status", "PENDING");
            transactionData.put("category_id", categoryId);
            transactionData.put("is_personal", false);

            Map<String, Object> receiptData = new HashMap<>();
            receiptData.put("receipt_id", 0);
            receiptData.put("ocr_status", "PENDING");
            receiptData.put("payment_amount", dto.getAmount());
            receiptData.put("created_at", LocalDateTime.now().toString());

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("event_id", UUID.randomUUID().toString());
            requestBody.put("occurred_at", LocalDateTime.now().toString());
            requestBody.put("transaction", transactionData);
            requestBody.put("receipt", receiptData);

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(requestBody, headers);
            // TODO: AI 서버 주소 (환경 변수 또는 프로퍼티 참조 권장)
            String aiUrl = "http://localhost:8000/predict";

            ResponseEntity<Map> response = restTemplate.postForEntity(aiUrl, request, Map.class);
            if (response.getStatusCode().is2xxSuccessful() && response.getBody() != null) {
                Object predObj = response.getBody().get("prediction");
                if (predObj instanceof Number) {
                    return ((Number) predObj).intValue() == 1;
                }
            }
        } catch (Exception e) {
            // AI 서버 오류 시 기존 Rule-based(10만원 이상) 로 fallback
            return dto.getAmount() >= 100000;
        }
        return false;
    }
}
