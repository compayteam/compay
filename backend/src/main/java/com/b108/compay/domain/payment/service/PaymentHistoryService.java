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

@Service
@RequiredArgsConstructor
public class PaymentHistoryService {

    private final PaymentRequestRepository paymentRequestRepository;

    @Transactional(readOnly = true)
    public PaymentHistoryListResponseDto getTransactionHistory(
            Long employeeId,
            LocalDate from,
            LocalDate to,
            Long categoryId,
            int page,
            int size
    ) {
        if (from != null && to != null && from.isAfter(to)) {
            throw new CustomException(ErrorCode.INVALID_PARAMETER);
        }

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
                .build();
    }
}
