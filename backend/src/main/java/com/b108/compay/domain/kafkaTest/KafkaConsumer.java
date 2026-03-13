package com.b108.compay.domain.kafkaTest;

import lombok.extern.slf4j.Slf4j;
import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Slf4j
@Service
public class KafkaConsumer {
    @KafkaListener(topics = "test-topic", groupId = "fintech-group")
    public void consumeMessage(String message){
        try{
            Thread.sleep(400);
        } catch (InterruptedException e) {
            e.printStackTrace();
        }
        log.info("[Consumer] 하나 처리 완료 : {}", message);
    }
}
