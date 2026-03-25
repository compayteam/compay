package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.entity.PaymentRequest;
import com.b108.compay.domain.payment.repository.PaymentRequestRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class FdsKafkaConsumerService {

    private final PaymentRequestRepository paymentRequestRepository;
    private final ObjectMapper objectMapper;

    @Transactional
    @KafkaListener(topics = "fds.result", groupId = "backend-fds-group")
    public void consumeFdsResult(String message) {
        try {
            log.info("[KafkaConsumer] AI FDS 검사 결과 수신: {}", message);
            JsonNode payload = objectMapper.readTree(message);

            // parsing
            String txIdStr = payload.path("transactionId").asText();
            JsonNode fraudResult = payload.path("fraud_result");

            if (txIdStr == null || txIdStr.isEmpty() || fraudResult.isMissingNode()) {
                log.warn("[KafkaConsumer] 잘못된 데이터 형식: {}", message);
                return;
            }

            int prediction = fraudResult.path("prediction").asInt();
            String riskLevel = fraudResult.path("risk_level").asText();
            double fraudScore = fraudResult.path("fraud_score").asDouble();
            long receiptId = fraudResult.path("receipt_id").asLong();

            // Here we need to flag the Request or Transaction.
            // AI returns transaction_id in the payload, but actually we need the request_id to flag it properly.
            // Wait, we can find the Transaction and flag the Transaction, or flag the PaymentRequest.
            // Let's flag the PaymentRequest by finding it via Transaction.
            // Actually, we can just log for now or flag if we have the right relations.
            
            // FDS 판단 결과 처리
            if (prediction == 1 || "HIGH".equalsIgnoreCase(riskLevel)) {
                log.warn("[FDS ALERT] 이상거래 감지! TxID: {}, Score: {}", txIdStr, fraudScore);
                // 어드민 알림이나 차후 처리를 위한 엔티티 업데이트 로직 필요 시 여기에 추가
            } else {
                log.info("[FDS INFO] 정상 거래. TxID: {}, Score: {}", txIdStr, fraudScore);
            }

        } catch (Exception e) {
            log.error("[KafkaConsumer] FDS 결과 처리 중 오류", e);
        }
    }
}
