package com.b108.compay.domain.kafkaTest;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/test/kafka")
@RequiredArgsConstructor
public class KafkaController {
    private final  KafkaProducer producer;

    @PostMapping("load-test")
    public String loadTest(){
        for(int i = 1; i <= 1000; i++){
            producer.sendMessage("test-topic", "테스트 메시지 입력");
        }
        return "테스트 메시지입력 성공";
    }

}
