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
import java.util.List;

@Service
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentQrService paymentQrService;
    private final PaymentRequestRepository paymentRequestRepository;
    private final TransactionRepository transactionRepository;
    private final SpendingLimitRepository spendingLimitRepository;
    private final MerchantCategoryRepository merchantCategoryRepository;
    private final CardRepository cardRepository;

    // POS 결제 요청 처리 (QR 스캔 시)
    @Transactional
    public PosPaymentResponseDto requestPaymentByPos(PosPaymentRequestDto dto) {
        // QR ID에서 사원 정보 추출
        Long employeeId = paymentQrService.getEmployeeIdFromQr(dto.getQrId());

        // MCC 코드를 통해 카테고리 매핑
        merchantCategoryRepository.findByCode(dto.getMccCode())
                .orElseThrow(() -> new CustomException(ErrorCode.UNSUPPORTED_AUTH_TYPE));

        // TODO: MCC -> CategoryId 매핑 로직 (현재는 임시로 1L 고정)
        Long categoryId = 1L;

        // 결제 요청(Pending) 생성
        PaymentRequest request = new PaymentRequest(
                employeeId,
                dto.getMerchantId(),
                categoryId,
                dto.getAmount());

        // 결제 금액이 10만원 이상이거나 특정 업종일 경우 FDS 의심 (임시 Rule-based)
        boolean isFdsFlagged = dto.getAmount() >= 100000;
        if (isFdsFlagged) {
            request.flagFds();
        }

        paymentRequestRepository.save(request);
        return new PosPaymentResponseDto(request.getId(), isFdsFlagged);
    }

    // 카테고리별 잔액 조회
    @Transactional
    public BalanceResponseDto getBalances(Long employeeId) {
        List<SpendingLimit> limits = spendingLimitRepository.findByIdEmployeeId(employeeId);

        List<BalanceResponseDto.CategoryBalanceDto> categoryBalances = limits.stream()
                .peek(SpendingLimit::checkAndReset) // 조회 시점에 한도 리셋 여부 확인 및 반영
                .map(limit -> BalanceResponseDto.CategoryBalanceDto.builder()
                        .category(limit.getId().getCategoryId().toString()) // TODO: Category name lookup
                        .limit(limit.getMonthlyLimit())
                        .used(limit.getMonthlyUsed())
                        .remaining(limit.getRemainingMonthly())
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

        executePaymentLogic(request, employeeId);
    }

    // 가맹점 결제 승인 (FDS가 아닌 정상 결제)
    @Transactional
    public void approvePaymentByPos(Long requestId) {
        PaymentRequest request = paymentRequestRepository.findById(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        if (request.getIsFdsFlagged()) {
            throw new CustomException(ErrorCode.FORBIDDEN); // 가맹점에서 승인 불가, 사용자 인증 필요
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
}
