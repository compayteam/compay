package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.dto.PaymentHistoryListResponseDto;
import com.b108.compay.domain.payment.repository.TransactionHistoryProjection;
import com.b108.compay.domain.payment.repository.TransactionRepository;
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

@Service
@RequiredArgsConstructor
public class PaymentHistoryService {

    private final TransactionRepository transactionRepository;

    @Transactional(readOnly = true)
    public PaymentHistoryListResponseDto getTransactionHistory(
            Long employeeId,
            LocalDate from,
            LocalDate to,
            Long categoryId,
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

        Page<TransactionHistoryProjection> result = transactionRepository.findByFilters(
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

    private PaymentHistoryListResponseDto.TransactionItemDto toItemDto(TransactionHistoryProjection p) {
        OffsetDateTime approvedAt = p.getApprovedAt() != null
                ? p.getApprovedAt().atOffset(ZoneOffset.UTC)
                : null;
        return PaymentHistoryListResponseDto.TransactionItemDto.builder()
                .transactionId(p.getTransactionId())
                .merchantName(p.getMerchantName())
                .amount(p.getAmount())
                .status(p.getStatus())
                .categoryName(p.getCategoryName())
                .approvedAt(approvedAt)
                .build();
    }
}
