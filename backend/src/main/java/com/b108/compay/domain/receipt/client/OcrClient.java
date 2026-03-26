package com.b108.compay.domain.receipt.client;

import com.b108.compay.domain.receipt.dto.OcrResponseDto;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class OcrClient {

    private final RestTemplate restTemplate;

    // FastAPI 서버 주소 (application.yml 등에서 주입받는 것을 권장)
    @Value("${ocr.fastapi.url}")
    private String fastApiUrl;

    public OcrResponseDto extractReceiptInfo(String imageUrl) {
        // FastAPI로 보낼 요청 바디 생성
        Map<String, String> requestBody = new HashMap<>();
        requestBody.put("image_url", imageUrl);

        // HTTP 헤더 설정
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Map<String, String>> requestEntity = new HttpEntity<>(requestBody, headers);

        // POST 요청 보내기
        ResponseEntity<OcrResponseDto> response = restTemplate.exchange(
                fastApiUrl + "/ocr/url", // FastAPI 엔드포인트
                HttpMethod.POST,
                requestEntity,
                OcrResponseDto.class
        );

        return response.getBody();
    }
}
