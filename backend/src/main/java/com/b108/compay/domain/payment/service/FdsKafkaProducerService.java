package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.entity.PaymentRequest;
import com.b108.compay.domain.payment.entity.Transaction;
import com.b108.compay.domain.payment.repository.PaymentRequestRepository;
import com.b108.compay.domain.payment.repository.TransactionRepository;
import com.b108.compay.domain.receipt.entity.Receipt;
import com.b108.compay.domain.receipt.repository.ReceiptRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class FdsKafkaProducerService {

    private final KafkaTemplate<String, String> kafkaTemplate;
    private final PaymentRequestRepository paymentRequestRepository;
    private final TransactionRepository transactionRepository;
    private final ReceiptRepository receiptRepository;
    private final ObjectMapper objectMapper;

    // AI 파이프라인으로 전송 (결제와 영수증 인증이 모두 완료된 시점에 호출됨)
    @Transactional(readOnly = true)
    public void sendFdsEvaluationRequest(Long requestId) {
        log.info("[FDS Request] AI 서버로 이상거래 탐지 백그라운드 요청 시작 - requestId: {}", requestId);

        PaymentRequest request = paymentRequestRepository.findById(requestId)
                .orElseThrow(() -> new CustomException(ErrorCode.TRANSACTION_NOT_FOUND));

        Receipt receipt = receiptRepository.findByRequestId(requestId)
                .orElse(null);

        if (receipt == null) {
            log.warn("[FDS Request] 아직 영수증 정보가 없습니다. (requestId={})", requestId);
            return;
        }

        List<Transaction> transactions = transactionRepository.findByRequestId(requestId);
        if (transactions.isEmpty()) {
            log.warn("[FDS Request] 승인된 결제 트랜잭션 내역이 없습니다. (requestId={})", requestId);
            return;
        }

        // FDS는 결제건 전체를 대상으로 평가하므로, 대표 트랜잭션 정보(또는 전체 합산)를 전달.
        // 본 로직에서는 주 결제 트랜잭션을 기준으로 패싱합니다.
        Transaction transaction = transactions.get(0);

        try {
            Map<String, Object> transactionData = new HashMap<>();
            transactionData.put("transaction_id", transaction.getId());
            transactionData.put("employee_id", request.getEmployeeId());
            transactionData.put("card_id", transaction.getCardId());
            transactionData.put("merchant_id", request.getMerchantId());
            transactionData.put("merchant_name", ""); // 추후 상점명 매핑 필요 시 추가
            transactionData.put("amount", transaction.getAmount());
            transactionData.put("approved_at", transaction.getApprovedAt() != null ? transaction.getApprovedAt().toString() : LocalDateTime.now().toString());
            transactionData.put("status", transaction.getStatus().name());
            transactionData.put("category_id", request.getCategoryId());
            transactionData.put("is_personal", transaction.getIsPersonal());

            Map<String, Object> receiptData = new HashMap<>();
            receiptData.put("receipt_id", receipt.getId());
            receiptData.put("store_name", receipt.getStoreName());
            receiptData.put("receipt_total_amount", receipt.getReceiptTotalAmount());
            receiptData.put("ocr_status", receipt.getOcrStatus());
            receiptData.put("store_name", receipt.getStoreName());
            receiptData.put("receipt_total_amount", receipt.getReceiptTotalAmount());
            if (receipt.getReceiptTotalAmount() != null) {
                receiptData.put("payment_amount", receipt.getReceiptTotalAmount());
            } else {
                receiptData.put("payment_amount", transaction.getAmount()); // Fallback
            }
            receiptData.put("receipt_date",
                    receipt.getReceiptDate() != null ? receipt.getReceiptDate().toString() : null);

            // ocrRawData 파싱하여 추가 정보(location, access_num, card_last4) 매핑 시도
            if (receipt.getOcrRawData() != null && !receipt.getOcrRawData().isEmpty()) {
                try {
                    com.fasterxml.jackson.databind.JsonNode ocrNode = objectMapper.readTree(receipt.getOcrRawData());
                    if (ocrNode.has("location"))
                        receiptData.put("location", ocrNode.get("location").asText(null));
                    if (ocrNode.has("access_num"))
                        receiptData.put("access_num", ocrNode.get("access_num").asText(null));
                } catch (Exception e) {
                    log.warn("영수증 OCR Raw Data 파싱 실패: {}", e.getMessage());
                }
            }

            receiptData.put("created_at", receipt.getCreatedAt() != null ? receipt.getCreatedAt().toString() : LocalDateTime.now().toString());

            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("event_id", UUID.randomUUID().toString());
            requestBody.put("occurred_at", LocalDateTime.now().toString());
            requestBody.put("transaction", transactionData);
            requestBody.put("receipt", receiptData);

            String jsonPayload = objectMapper.writeValueAsString(requestBody);
            kafkaTemplate.send("payment.completed", jsonPayload);
            log.info("[KafkaProducer] FDS 이상거래 검사 평가 요청 전송 완료 -> Topic: payment.completed");

        } catch (JsonProcessingException e) {
            log.error("[KafkaProducer] FDS 평가 요청 JSON 변환 실패", e);
        } catch (Exception e) {
            log.error("[KafkaProducer] FDS Kafka 전송 중 알 수 없는 오류", e);
        }
    }
}
