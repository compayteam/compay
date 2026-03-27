package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.dto.PaymentHistoryListResponseDto;
import com.b108.compay.domain.payment.repository.PaymentRequestProjection;
import com.b108.compay.domain.payment.repository.PaymentRequestRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;
import java.util.stream.Collectors;

import com.b108.compay.domain.payment.repository.TransactionRepository;
import com.b108.compay.domain.payment.repository.PaymentDetailProjection;
import com.b108.compay.domain.payment.dto.PaymentDetailResponseDto;
import com.fasterxml.jackson.databind.ObjectMapper;

@Service
@RequiredArgsConstructor
public class PaymentHistoryService {

    private final PaymentRequestRepository paymentRequestRepository;
    private final TransactionRepository transactionRepository;

    @Transactional(readOnly = true)
    public PaymentHistoryListResponseDto getTransactionHistory(
            Long employeeId,
            LocalDate from,
            LocalDate to,
            String categoryId,
            int page,
            int size
    ) {
        // from > to 날짜 역순 검증
        if (from != null && to != null && from.isAfter(to)) {
            throw new CustomException(ErrorCode.INVALID_PARAMETER);
        }

        // LocalDate → OffsetDateTime 변환 (from: 00:00:00 UTC, to: 23:59:59 UTC)
        OffsetDateTime fromDt = (from != null) ? from.atStartOfDay().atOffset(ZoneOffset.UTC) : null;
        OffsetDateTime toDt   = (to   != null) ? to.atTime(23, 59, 59).atOffset(ZoneOffset.UTC) : null;

        Page<PaymentRequestProjection> result = paymentRequestRepository.findByFilters(
                employeeId,
                fromDt,
                toDt,
                categoryId,
                PageRequest.of(page, size)
        );

        List<PaymentHistoryListResponseDto.TransactionItemDto> content = result.getContent().stream()
                .map(this::toItemDto)
                .collect(Collectors.toList());

        return PaymentHistoryListResponseDto.builder()
                .content(content)
                .page(result.getNumber())
                .size(result.getSize())
                .totalElements(result.getTotalElements())
                .totalPages(result.getTotalPages())
                .build();
    }

    public PaymentDetailResponseDto getTransactionDetail(Long employeeId, List<Long> transactionIds) {
        if (transactionIds == null || transactionIds.isEmpty()) {
            throw new CustomException(ErrorCode.INVALID_PARAMETER);
        }

        List<PaymentDetailProjection> list = transactionRepository.findPaymentDetailByIds(transactionIds);
        if (list.isEmpty()) {
            throw new CustomException(ErrorCode.TRANSACTION_NOT_FOUND);
        }

        PaymentDetailProjection first = list.get(0);
        Long requestId = first.getRequestId();

        for (PaymentDetailProjection p : list) {
            if (!p.getRequestId().equals(requestId)) {
                throw new CustomException(ErrorCode.INVALID_TRANSACTION_GROUP);
            }
        }

        // JWT 권한 체크 (구현 후 해제)
        // if (!first.getEmployeeId().equals(employeeId)) {
        //     throw new CustomException(ErrorCode.FORBIDDEN);
        // }

        List<PaymentDetailResponseDto.PaymentDto> payments = list.stream().map(p -> PaymentDetailResponseDto.PaymentDto.builder()
                .transactionId(p.getTransactionId())
                .amount(p.getAmount())
                .currency("KRW") // 임시 고정
                .status(p.getStatus())
                .paymentMethod("QR") // 임시 고정
                .approvedAt(p.getApprovedAt() != null ? p.getApprovedAt().atOffset(ZoneOffset.UTC) : null)
                .isPersonal(p.getIsPersonal())
                .build()).collect(Collectors.toList());

        ObjectMapper mapper = new ObjectMapper();
        Object receiptItems = null;
        if (first.getOcrRawData() != null && !first.getOcrRawData().trim().isEmpty()) {
            try {
                receiptItems = mapper.readValue(first.getOcrRawData(), Object.class);
            } catch (Exception e) {}
        }

        return PaymentDetailResponseDto.builder()
                .requestId(first.getRequestId())
                .merchant(PaymentDetailResponseDto.MerchantDto.builder()
                        .merchantId(first.getMerchantId())
                        .merchantName(first.getMerchantName())
                        .mccId(first.getMccId())
                        .build())
                .payments(payments)
                .employee(PaymentDetailResponseDto.EmployeeDto.builder()
                        .employeeId(first.getEmployeeId())
                        .name(first.getEmployeeName())
                        .department(String.valueOf(first.getEmployeeDepartmentId()))
                        .build())
                .receipt(first.getReceiptId() != null ? PaymentDetailResponseDto.ReceiptDto.builder()
                        .receiptId(first.getReceiptId())
                        .items(receiptItems)
                        .build() : null)
                .build();
    }

    private PaymentHistoryListResponseDto.TransactionItemDto toItemDto(PaymentRequestProjection p) {
        OffsetDateTime approvedAt = p.getApprovedAt() != null
                ? p.getApprovedAt().atOffset(ZoneOffset.UTC)
                : null;
        return PaymentHistoryListResponseDto.TransactionItemDto.builder()
                .requestId(p.getRequestId())
                .merchantName(p.getMerchantName())
                .categoryName(p.getCategoryName())
                .amount(p.getAmount())
                .status(p.getStatus())
                .corpTransactionId(p.getCorpTransactionId())
                .personalTransactionId(p.getPersonalTransactionId())
                .approvedAt(approvedAt)
                .isFdsFlagged(p.getIsFdsFlagged())
                .isReceiptRequired(p.getIsReceiptRequired())
                .build();
    }
}
