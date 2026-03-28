package com.b108.compay.domain.receipt.service;

import com.b108.compay.domain.payment.entity.Transaction;
import com.b108.compay.domain.payment.entity.TransactionStatus;
import com.b108.compay.domain.payment.repository.TransactionRepository;
import com.b108.compay.domain.payment.service.FdsKafkaProducerService;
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
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReceiptService {

    private final ReceiptRepository receiptRepository;
    private final S3Service s3Service;
    private final FdsKafkaProducerService fdsKafkaProducerService;
    private final OcrClient ocrClient;
    private final TransactionRepository txRepository;

    public OcrResponseDto extractReceiptInfo(OcrRequestDto dto) {
        // 1. FastAPI가 읽어갈 수 있도록 S3 다운로드용 임시 URL 발급
        String presignedGetUrl = s3Service.generateGetPresignedUrl(dto.getImageUrl());

        // 2. FastAPI 호출해서 OCR 결과 받아오기 (몇 초 대기, DB 커넥션 없음!)
        OcrResponseDto ocrResult = ocrClient.extractReceiptInfo(presignedGetUrl);

        // 3. 받아온 결과를 그대로 프론트엔드로 반환 (사용자 화면에 보여주기 위함)
        return ocrResult;
    }

    @Transactional
    public Long saveReceipt(ReceiptSaveRequestDto dto){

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
                .ocrStatus(OcrStatus.SUCCESS)
                .ocrRawData(dto.getOcrRawDataJson())
                .build();

        Long savedId = receiptRepository.save(receipt).getId();

        //영수증 저장시 트랜잭션 approved 추가

        List<Transaction> completedTransactions = txRepository.findCompletedTransactions(dto.getRequestId());
        List<Transaction> transactions = new ArrayList<>();

        for(Transaction t : completedTransactions){
            transactions.add(Transaction.builder()
                    .requestId(t.getRequestId())
                    .cardId(t.getCardId())
                    .amount(t.getAmount())
                    .status(TransactionStatus.APPROVED)
                    .isPersonal(t.getIsPersonal())
                    .build());
        }

        txRepository.saveAll(transactions);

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
