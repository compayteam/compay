package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.dto.FinopenDeleteReqDto;
import com.b108.compay.domain.payment.dto.FinopenDeleteResDto;
import com.b108.compay.domain.payment.dto.PaymentCancelEventDto;
import com.b108.compay.domain.payment.entity.PaymentRequest;
import com.b108.compay.domain.payment.entity.SpendingLimit;
import com.b108.compay.domain.payment.entity.Transaction;
import com.b108.compay.domain.payment.entity.TransactionStatus;
import com.b108.compay.domain.payment.repository.PaymentRequestRepository;
import com.b108.compay.domain.payment.repository.SpendingLimitRepository;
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
    private final PaymentRequestRepository paymentRequestRepository;
    private final SpendingLimitRepository spendingLimitRepository;
    private final ObjectMapper objectMapper;
    private final RestTemplate restTemplate;

    @Value("${ssafy.api-key}")
    private String apiKey;

    @Value("${ssafy.base-url}")
    private String ssafyBaseUrl;

    private static final String DELETE_TRANSACTION_PATH = "/edu/creditCard/deleteTransaction";

    @KafkaListener(topics = "payment-cancel-topic", groupId = "payment-group-v2")
    @Transactional
    public void consumeCancelEvent(String message) {
        try {
            // 1. JSON payload → PaymentCancelEventDto 역직렬화
            PaymentCancelEventDto event = objectMapper.readValue(message, PaymentCancelEventDto.class);
            log.info("[CancelConsumer] 결제 취소 이벤트 수신 - transactionId: {}", event.getTransactionId());

            // 2. 멱등성 검증: 이미 CANCELED이면 스킵
            Transaction originalTx = transactionRepository.findById(event.getTransactionId())
                    .orElseThrow(() -> new RuntimeException("원본 결제 내역 없음"));

            boolean alreadyCanceled = transactionRepository.existsByRequestIdAndCardIdAndStatus(
                    originalTx.getRequestId(),
                    originalTx.getCardId(),
                    TransactionStatus.CANCELED
            );

            if (alreadyCanceled) {
                log.info("[CancelConsumer] 이미 취소 이력이 존재함 (멱등성 통과) - transactionId: {}", event.getTransactionId());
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

                Transaction canceledTx = Transaction.builder()
                        .requestId(originalTx.getRequestId())
                        .cardId(originalTx.getCardId())
                        .amount(originalTx.getAmount())
                        .status(TransactionStatus.CANCELED)
                        .isPersonal(originalTx.getIsPersonal())
                        .build();

                transactionRepository.save(canceledTx);
                log.info("[CancelConsumer] 결제 취소 성공 및 이력 저장 완료 - transactionId: {}", event.getTransactionId());

                if(!originalTx.getIsPersonal()) {
                    PaymentRequest request = paymentRequestRepository.findById(originalTx.getRequestId())
                            .orElseThrow(() -> new RuntimeException("원본 결제 요청 정보를 찾을 수 없음"));

                    // 2. 해당 직원의 해당 카테고리 한도 정보 가져오기
                    SpendingLimit limit = spendingLimitRepository
                            .findByIdEmployeeIdAndIdCategoryId(request.getEmployeeId(), request.getCategoryId())
                            .orElseThrow(() -> new RuntimeException("한도 정보를 찾을 수 없음"));


                    limit.refund(originalTx.getAmount());
                    spendingLimitRepository.save(limit);

                    log.info("[CancelConsumer] 법인카드 한도 복구 완료 - 복구 금액: {}", originalTx.getAmount());
                }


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
                .institutionTransactionUniqueNo(transmissionDate + transmissionTime + String.format("%06d", new java.util.Random().nextInt(1000000)))
                .apiKey(apiKey)
                .userKey(event.getUserKey())
                .build();

        return FinopenDeleteReqDto.builder()
                .header(header)
                .cardNo(event.getCardNo())
                .cvc(event.getCvc())
                .transactionUniqueNo(event.getTransactionUniqueNo())
                .build();
    }
}
