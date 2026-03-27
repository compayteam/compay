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
import com.b108.compay.global.external.ssafy.SsafyFintechClient;
import com.b108.compay.domain.member.service.SsafyCardService;
import com.b108.compay.domain.member.service.SsafyMemberService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestTemplate;

@Service
@RequiredArgsConstructor
@Slf4j
public class PaymentService {

    private final PaymentQrService paymentQrService;
    private final PaymentRequestRepository paymentRequestRepository;
    private final TransactionRepository transactionRepository;
    private final SpendingLimitRepository spendingLimitRepository;
    private final MerchantCategoryRepository merchantCategoryRepository;
    private final CardRepository cardRepository;
    private final CategoryRepository categoryRepository;
    private final EmployeeRepository employeeRepository;
    private final AiFdsClient aiFdsClient;
    private final SsafyFintechClient ssafyFintechClient;
    private final SsafyMemberService ssafyMemberService;
    private final SsafyCardService ssafyCardService;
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
        if ("BLOCKED".equals(fdsResult)) {
            request.cancel();
            paymentRequestRepository.save(request);
            throw new FdsBlockedException();
        }

        boolean isFdsFlagged = "SUSPICIOUS".equals(fdsResult);
        if (isFdsFlagged) {
            request.flagFds();
            isFdsFlagged = true;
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
        SpendingLimit limit = spendingLimitRepository
                .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));

        Long amountToPay = request.getTotalAmount();
        Long remainingDaily = Math.max(0L, limit.getDailyLimit() - limit.getDailyUsed());

        List<Card> corporateCards = cardRepository.findByEmployeeId(employeeId).stream()
                .filter(c -> c.getDepartmentId() != null)
                .toList();
        List<Card> personalCards = cardRepository.findByEmployeeIdAndDepartmentIdIsNull(employeeId);

        if (corporateCards.isEmpty()) throw new CustomException(ErrorCode.PAYMENT_AUTH_INVALID);
        Card corporateCard = corporateCards.get(0);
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

        for (Transaction tx : transactions) {
            Card card = cardRepository.findById(tx.getCardId())
                    .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CARD_INFO));

            // 법인카드는 관리자 이메일, 개인카드는 사용자 이메일 사용
            String email = tx.getIsPersonal() ? employee.getEmail() : "test100@compay.com";
            String userKey = ssafyFintechClient.searchUserKey(email);

            // 실제 카드 결제 요청
            ssafyFintechClient.payCard(userKey, card.getCardNumberEnc(), "123", request.getMerchantId(), tx.getAmount());

            tx.complete();
        }
        transactionRepository.saveAll(transactions);

        // 한도 차감
        SpendingLimit limit = spendingLimitRepository
                .findByIdEmployeeIdAndIdCategoryId(employeeId, request.getCategoryId())
                .orElseThrow(() -> new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));
        limit.use(request.getTotalAmount());
        spendingLimitRepository.save(limit);

        request.complete();
        paymentRequestRepository.save(request);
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

        processCardPayments(request, request.getEmployeeId());
    }
}
