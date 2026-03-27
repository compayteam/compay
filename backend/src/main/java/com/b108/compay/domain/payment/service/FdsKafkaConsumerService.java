package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.entity.PaymentRequest;
import com.b108.compay.domain.payment.entity.Transaction;
import com.b108.compay.domain.payment.entity.FdsLog;
import com.b108.compay.domain.payment.entity.FdsDetectionType;
import com.b108.compay.domain.payment.entity.FdsSeverity;
import com.b108.compay.domain.payment.repository.PaymentRequestRepository;
import com.b108.compay.domain.payment.repository.TransactionRepository;
import com.b108.compay.domain.payment.repository.FdsLogRepository;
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
    private final TransactionRepository transactionRepository;
    private final FdsLogRepository fdsLogRepository;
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

            Long transactionId = Long.parseLong(txIdStr);

            Long requestId = Long.parseLong(txIdStr);
            int prediction = fraudResult.path("prediction").asInt();
            String riskLevel = fraudResult.path("risk_level").asText();
            double fraudScore = fraudResult.path("fraud_score").asDouble();
            long receiptId = fraudResult.path("receipt_id").asLong();

            // 트랜잭션 및 결제 요청 내역 조회 (FDS 로그 저장을 위한 부가 정보 추출)
            Transaction transaction = transactionRepository.findById(transactionId).orElse(null);
            if (transaction == null) {
                log.warn("[KafkaConsumer] 트랜잭션을 찾을 수 없습니다. (txId: {})", transactionId);
                return;
            }

            PaymentRequest paymentRequest = paymentRequestRepository.findById(transaction.getRequestId()).orElse(null);
            if (paymentRequest == null) {
                log.warn("[KafkaConsumer] 결제 요청 내역을 찾을 수 없습니다. (requestId: {})", transaction.getRequestId());
                return;
            }

            // 트랜잭션 및 결제 요청 내역 조회 (FDS 로그 저장을 위한 부가 정보 추출)
            PaymentRequest paymentRequest = paymentRequestRepository.findById(requestId).orElse(null);
            if (paymentRequest == null) {
                log.warn("[KafkaConsumer] 결제 요청 내역을 찾을 수 없습니다.");
                return;
            }

            // FDS 판단 결과 처리
            if (prediction == 1 || "HIGH".equalsIgnoreCase(riskLevel)) {
                log.warn("[FDS ALERT] 이상거래 감지! TxID: {}, Score: {}", txIdStr, fraudScore);

                // DB fds_log 테이블에 저장
                FdsLog fdsLog = FdsLog.builder()
                        .transactionId(requestId)
                        .employeeId(paymentRequest.getEmployeeId())
                        .detectionType(FdsDetectionType.AMOUNT_ANOMALY) // AI 모델 탐지이므로 기본값 지정
                        .severity(FdsSeverity.HIGH)
                        .description(String.format("AI FDS Model Detect: Prediction %d, Score %.3f", prediction, fraudScore))
                        .amount(paymentRequest.getTotalAmount())
                        .latitude(paymentRequest.getLatitude())
                        .longitude(paymentRequest.getLongitude())
                        .build();

                fdsLogRepository.save(fdsLog);
                log.info("[KafkaConsumer] fds_log 테이블에 이상거래 데이터 영속화 완료 (txId: {})", requestId);

            } else {
                log.info("[FDS INFO] 정상 거래. TxID: {}, Score: {}", txIdStr, fraudScore);
            }

        } catch (Exception e) {
            log.error("[KafkaConsumer] FDS 결과 처리 중 오류", e);
        }
    }
}
