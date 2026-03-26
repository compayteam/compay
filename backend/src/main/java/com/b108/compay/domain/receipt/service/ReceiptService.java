package com.b108.compay.domain.receipt.service;

import com.b108.compay.domain.receipt.entity.Receipt;
import com.b108.compay.domain.receipt.dto.ReceiptSaveRequestDto;
import com.b108.compay.domain.receipt.repository.ReceiptRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class ReceiptService {

    private final ReceiptRepository receiptRepository;
    private final S3Service s3Service;

    @Transactional
    public Long saveReceipt(ReceiptSaveRequestDto dto) {
        Receipt receipt = Receipt.create(dto.getRequestId(), dto.getImageUrl());
        Long savedId = receiptRepository.save(receipt).getId();
        return savedId;
    }

    @Transactional(readOnly = true)
    public String getDownloadUrl(Long requestId) {
        Receipt receipt = receiptRepository.findByRequestId(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));
        return s3Service.generateGetPresignedUrl(receipt.getImageUrl());
    }
}
