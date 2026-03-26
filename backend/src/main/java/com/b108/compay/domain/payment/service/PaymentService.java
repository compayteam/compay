package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.card.entity.Card;
import com.b108.compay.domain.card.entity.CardStatus;
import com.b108.compay.domain.card.repository.CardRepository;
import com.b108.compay.domain.payment.dto.*;
import com.b108.compay.domain.payment.entity.*;
import com.b108.compay.domain.payment.repository.*;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentQrService paymentQrService;
    private final PaymentRequestRepository paymentRequestRepository;
    private final TransactionRepository transactionRepository;
    private final SpendingLimitRepository spendingLimitRepository;
    private final MerchantCategoryRepository merchantCategoryRepository;
    private final CardRepository cardRepository;
    private final CategoryRepository categoryRepository;
    private final PaymentRuleEngine paymentRuleEngine;

    // POS 결제 요청 처리 (QR 스캔 시)
    @Transactional
    public PosPaymentResponseDto requestPaymentByPos(PosPaymentRequestDto dto) {
        // QR ID에서 사원 정보 추출
        Long employeeId = paymentQrService.getEmployeeIdFromQr(dto.getQrId());

        // MCC 코드를 통해 카테고리 매핑
        merchantCategoryRepository.findByCode(dto.getMccCode())
                .orElseThrow(() -> new CustomException(ErrorCode.UNSUPPORTED_AUTH_TYPE));

        // TODO: MCC -> CategoryId 매핑 로직 (현재는 임시로 "1" 고정)
        String categoryId = "1";

        // 결제 요청(Pending) 생성
        PaymentRequest request = new PaymentRequest(
                employeeId,
                dto.getMerchantId(),
                categoryId,
                dto.getAmount());

        // Rule Engine Check (요청 시점)
        RuleResult ruleResult = paymentRuleEngine.evaluateAtRequest(
                dto.getAmount(),
                dto.getMccCode(),
                String.valueOf(dto.getMerchantId()),
                null, null, null, null, null
        );

        boolean isFdsFlagged = false;
        if (ruleResult == RuleResult.BLOCK) {
            throw new CustomException(ErrorCode.FORBIDDEN); // 강제 거절
        } else if (ruleResult == RuleResult.REQUIRES_ADDITIONAL_AUTH) {
            request.flagFds();
            isFdsFlagged = true;
        }

        paymentRequestRepository.save(request);
        return new PosPaymentResponseDto(request.getId(), isFdsFlagged);
    }

    @Transactional(readOnly = true)
    public BalanceResponseDto getBalances(Long employeeId) {
        List<SpendingLimit> limits = spendingLimitRepository.findByIdEmployeeId(employeeId);
        
        // 카테고리 이름 매핑을 위해 전체 카테고리 정보 조회
        Map<String, String> categoryMap = new HashMap<>();
        categoryRepository.findAll().forEach(cat -> categoryMap.put(cat.getId(), cat.getName()));

        List<BalanceResponseDto.CategoryBalanceDto> categoryBalances = limits.stream()
                .peek(SpendingLimit::checkAndReset) // 조회 시점에 한도 리셋 여부 확인 및 반영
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

    // 최종 결제 승인 (사용자용 FDS 승인 및 일반 승인 공용)
    @Transactional
    public void approvePayment(Long employeeId, PaymentApproveRequestDto dto) {
        PaymentRequest request = paymentRequestRepository.findById(dto.getRequestId())
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        if (!request.getEmployeeId().equals(employeeId)) {
            throw new CustomException(ErrorCode.PAYMENT_AUTH_INVALID);
        }

        SpendingLimit limit = spendingLimitRepository
                .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));
                
        List<Card> cards = cardRepository.findByEmployeeId(employeeId);
        Long mainCardId = cards.isEmpty() ? 0L : cards.get(0).getId();

        RuleResult approveResult = paymentRuleEngine.evaluateAtApprove(employeeId, mainCardId, request.getTotalAmount(), limit);
        if (approveResult == RuleResult.BLOCK) {
            throw new CustomException(ErrorCode.FORBIDDEN);
        }

        executePaymentLogic(request, limit, cards);
    }

    // 가맹점 결제 승인 (FDS가 아닌 정상 결제)
    @Transactional
    public void approvePaymentByPos(Long requestId) {
        PaymentRequest request = paymentRequestRepository.findById(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        if (request.getIsFdsFlagged()) {
            throw new CustomException(ErrorCode.FORBIDDEN); // 가맹점에서 승인 불가, 사용자 인증 필요
        }

        SpendingLimit limit = spendingLimitRepository
                .findByIdEmployeeIdAndIdCategoryId(request.getEmployeeId(), request.getCategoryId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));
                
        List<Card> cards = cardRepository.findByEmployeeId(request.getEmployeeId());
        Long mainCardId = cards.isEmpty() ? 0L : cards.get(0).getId();

        RuleResult approveResult = paymentRuleEngine.evaluateAtApprove(request.getEmployeeId(), mainCardId, request.getTotalAmount(), limit);
        if (approveResult == RuleResult.BLOCK) {
            throw new CustomException(ErrorCode.FORBIDDEN);
        } else if (approveResult == RuleResult.REQUIRES_ADDITIONAL_AUTH) {
            request.flagFds();
            throw new CustomException(ErrorCode.FORBIDDEN); // 인증 필요로 전환 후 이번 승인은 거절
        }

        executePaymentLogic(request, limit, cards);
    }

    private void executePaymentLogic(PaymentRequest request, SpendingLimit limit, List<Card> cards) {
        Long amountToPay = request.getTotalAmount();
        Long remainingLimit = limit.getRemainingMonthly();

        // 카드 정보 조회 (임시로 첫 번째 카드들을 각각 법인/개인으로 간주)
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
                    .status(TransactionStatus.APPROVED)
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
                        .status(TransactionStatus.APPROVED)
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
                    .status(TransactionStatus.APPROVED)
                    .isPersonal(true)
                    .build());
        }

        transactionRepository.saveAll(transactions);
        request.complete();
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
