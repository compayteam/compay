package com.b108.compay.global.external.fds;

import com.b108.compay.domain.payment.dto.FdsCheckRequestDto;
import com.b108.compay.domain.payment.dto.FdsCheckResponseDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Slf4j
@Component
@RequiredArgsConstructor
public class AiFdsClient {

    private final RestTemplate restTemplate;

    @Value("${ai.fds.url}")
    private String fdsUrl;

    public FdsCheckResponseDto checkRule(FdsCheckRequestDto requestDto) {
        log.info("Requesting FDS check to: {}", fdsUrl);
        try {
            return restTemplate.postForObject(fdsUrl, requestDto, FdsCheckResponseDto.class);
        } catch (Exception e) {
            log.error("FDS check failed: {}", e.getMessage());
            return null;
        }
    }
}
