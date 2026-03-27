package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.entity.PaymentOutbox;
import com.b108.compay.domain.payment.repository.PaymentOutboxRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

/**
 * Outbox 릴레이 스케줄러: INIT 상태의 Outbox 레코드를 주기적으로 폴링하여 카프카로 전송.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class PaymentOutboxRelayService {

    private final PaymentOutboxRepository paymentOutboxRepository;
    private final KafkaTemplate<String, String> kafkaTemplate;

    @Scheduled(fixedDelay = 5000)
    public void relayOutbox() {
        List<PaymentOutbox> pendingList = paymentOutboxRepository.findByStatus("INIT");

        for (PaymentOutbox outbox : pendingList) {
            try {
                kafkaTemplate.send(outbox.getTopic(), outbox.getPayload())
                        .whenComplete((result, ex) -> {
                            if (ex == null) {
                                markAsDone(outbox.getId());
                                log.info("[OutboxRelay] 카프카 전송 성공 - outboxId: {}, topic: {}",
                                        outbox.getId(), outbox.getTopic());
                            } else {
                                log.error("[OutboxRelay] 카프카 전송 실패 - outboxId: {}, error: {}",
                                        outbox.getId(), ex.getMessage());
                            }
                        });
            } catch (Exception e) {
                log.error("[OutboxRelay] 카프카 전송 중 예외 발생 - outboxId: {}", outbox.getId(), e);
            }
        }
    }

    @Transactional
    public void markAsDone(Long outboxId) {
        paymentOutboxRepository.findById(outboxId).ifPresent(outbox -> {
            outbox.markDone();
            paymentOutboxRepository.save(outbox);
        });
    }
}
