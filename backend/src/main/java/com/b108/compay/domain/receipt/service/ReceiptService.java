package com.b108.compay.domain.receipt.service;

import com.b108.compay.domain.payment.service.FdsKafkaProducerService;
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
    private final FdsKafkaProducerService fdsKafkaProducerService;

    @Transactional
    public Long saveReceipt(ReceiptSaveRequestDto dto) {
        Receipt receipt = Receipt.create(dto.getRequestId(), dto.getImageUrl());
        Long savedId = receiptRepository.save(receipt).getId();
        
        // 영수증 인증 처리가 완료되었다고 간주하고 비동기 AI-FDS 모델 파이프라인으로 넘김
        try {
            fdsKafkaProducerService.sendFdsEvaluationRequest(dto.getRequestId());
        } catch (Exception e) {
            // Kafka 에러로 인해 영수증 저장이 롤백되지 않도록 방어 코드
        }
        
        return savedId;
    }

    @Transactional(readOnly = true)
    public String getDownloadUrl(Long requestId) {
        Receipt receipt = receiptRepository.findByRequestId(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));
        return s3Service.generateGetPresignedUrl(receipt.getImageUrl());
    }
}
