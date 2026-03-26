package com.b108.compay.domain.receipt.service;

import com.b108.compay.domain.receipt.client.OcrClient;
import com.b108.compay.domain.receipt.dto.OcrRequestDto;
import com.b108.compay.domain.receipt.dto.OcrResponseDto;
import com.b108.compay.domain.receipt.entity.OcrStatus;
import com.b108.compay.domain.receipt.entity.Receipt;
import com.b108.compay.domain.receipt.dto.ReceiptSaveRequestDto;
import com.b108.compay.domain.receipt.repository.ReceiptRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
public class ReceiptService {

    private final ReceiptRepository receiptRepository;
    private final S3Service s3Service;
    private final OcrClient ocrClient;

    public OcrResponseDto extractReceiptInfo(OcrRequestDto dto) {
        // 1. FastAPI가 읽어갈 수 있도록 S3 다운로드용 임시 URL 발급
        String presignedGetUrl = s3Service.generateGetPresignedUrl(dto.getImageUrl());

        // 2. FastAPI 호출해서 OCR 결과 받아오기 (몇 초 대기, DB 커넥션 없음!)
        OcrResponseDto ocrResult = ocrClient.extractReceiptInfo(presignedGetUrl);

        // 3. 받아온 결과를 그대로 프론트엔드로 반환 (사용자 화면에 보여주기 위함)
        return ocrResult;
    }

    @Transactional
    public Long saveReceipt(ReceiptSaveRequestDto dto) {

        LocalDateTime receiptDate = null;
        if (dto.getReceiptDate() != null) {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
            receiptDate = LocalDateTime.parse(dto.getReceiptDate(), formatter);
        }
        Receipt receipt = Receipt.builder()
                .requestId(dto.getRequestId())
                .imageUrl(dto.getImageUrl())
                .storeName(dto.getStoreName())
                .receiptTotalAmount(dto.getReceiptTotalAmount() != null ? dto.getReceiptTotalAmount().longValue() : 0L)
                .receiptDate(receiptDate)
                .ocrStatus(OcrStatus.SUCCESS) // 👈 문자열 대신 깔끔하게 Enum 사용!
                .ocrRawData(dto.getOcrRawDataJson())
                .build();
//        Receipt receipt = Receipt.create(dto.getRequestId(), dto.getImageUrl());
        return receiptRepository.save(receipt).getId();
    }

    @Transactional(readOnly = true)
    public String getDownloadUrl(Long requestId) {
        Receipt receipt = receiptRepository.findByRequestId(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));
        return s3Service.generateGetPresignedUrl(receipt.getImageUrl());
    }
}
