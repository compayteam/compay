package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.dto.FinopenDeleteReqDto;
import com.b108.compay.domain.payment.dto.FinopenDeleteResDto;
import com.b108.compay.domain.payment.dto.PaymentCancelEventDto;
import com.b108.compay.domain.payment.entity.Transaction;
import com.b108.compay.domain.payment.entity.TransactionStatus;
import com.b108.compay.domain.payment.repository.TransactionRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.UUID;

/**
 * 카프카 컨슈머: payment-cancel-topic 메시지를 수신하여 SSAFY 결제 취소 API 호출.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentCancelConsumerService {

    private final TransactionRepository transactionRepository;
    private final ObjectMapper objectMapper;
    private final RestTemplate restTemplate;

    @Value("${ssafy.api-key}")
    private String apiKey;

    @Value("${ssafy.base-url}")
    private String ssafyBaseUrl;

    private static final String DELETE_TRANSACTION_PATH = "/edu/creditCard/deleteTransaction";

    @KafkaListener(topics = "payment-cancel-topic", groupId = "payment-group")
    @Transactional
    public void consumeCancelEvent(String message) {
        try {
            // 1. JSON payload → PaymentCancelEventDto 역직렬화
            PaymentCancelEventDto event = objectMapper.readValue(message, PaymentCancelEventDto.class);
            log.info("[CancelConsumer] 결제 취소 이벤트 수신 - transactionId: {}", event.getTransactionId());

            // 2. 멱등성 검증: 이미 CANCELED이면 스킵
            Transaction transaction = transactionRepository.findById(event.getTransactionId())
                    .orElse(null);

            if (transaction == null) {
                log.warn("[CancelConsumer] 트랜잭션을 찾을 수 없음 - transactionId: {}", event.getTransactionId());
                return;
            }

            if (transaction.getStatus() == TransactionStatus.CANCELED) {
                log.info("[CancelConsumer] 이미 취소된 트랜잭션 - transactionId: {}", event.getTransactionId());
                return;
            }

            // 3. SSAFY API 요청 빌드
            FinopenDeleteReqDto reqDto = buildFinopenDeleteRequest(event);

            // 4. 외부 API 호출
            String url = ssafyBaseUrl + DELETE_TRANSACTION_PATH;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            HttpEntity<FinopenDeleteReqDto> httpEntity = new HttpEntity<>(reqDto, headers);

            ResponseEntity<FinopenDeleteResDto> response = restTemplate.postForEntity(
                    url, httpEntity, FinopenDeleteResDto.class);

            // 5. 응답 처리
            FinopenDeleteResDto resDto = response.getBody();
            if (resDto != null && resDto.getHeader() != null
                    && "H0000".equals(resDto.getHeader().getResponseCode())) {
                transaction.changeStatus(TransactionStatus.CANCELED);
                log.info("[CancelConsumer] 결제 취소 성공 - transactionId: {}", event.getTransactionId());
            } else {
                String responseCode = resDto != null && resDto.getHeader() != null
                        ? resDto.getHeader().getResponseCode() : "UNKNOWN";
                log.error("[CancelConsumer] 결제 취소 API 실패 - transactionId: {}, responseCode: {}",
                        event.getTransactionId(), responseCode);
                throw new RuntimeException("결제 취소 API 실패: responseCode=" + responseCode);
            }

        } catch (Exception e) {
            log.error("[CancelConsumer] 결제 취소 처리 중 예외 발생: {}", e.getMessage(), e);
            throw new RuntimeException("결제 취소 컨슈머 처리 실패", e);
        }
    }

    private FinopenDeleteReqDto buildFinopenDeleteRequest(PaymentCancelEventDto event) {
        LocalDateTime now = LocalDateTime.now();
        String transmissionDate = now.format(DateTimeFormatter.ofPattern("yyyyMMdd"));
        String transmissionTime = now.format(DateTimeFormatter.ofPattern("HHmmss"));

        FinopenDeleteReqDto.Header header = FinopenDeleteReqDto.Header.builder()
                .apiName("deleteTransaction")
                .transmissionDate(transmissionDate)
                .transmissionTime(transmissionTime)
                .institutionCode("00100")
                .fintechAppNo("001")
                .apiServiceCode("deleteTransaction")
                .institutionTransactionUniqueNo(UUID.randomUUID().toString().replace("-", "").substring(0, 20))
                .apiKey(apiKey)
                .userKey(apiKey)
                .build();

        return FinopenDeleteReqDto.builder()
                .header(header)
                .cardNo(event.getCardNo())
                .cvc(event.getCvc())
                .transactionUniqueNo(event.getTransactionUniqueNo())
                .build();
    }
}
