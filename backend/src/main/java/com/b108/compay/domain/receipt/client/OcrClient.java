package com.b108.compay.domain.receipt.client;

import com.b108.compay.domain.receipt.dto.OcrResponseDto;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.client.JdkClientHttpRequestFactory; // 추가됨
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.net.http.HttpClient; // 추가됨
import java.util.Map;

@Slf4j
@Component
public class OcrClient {

    @Value("${ocr.fastapi.url}")
    private String fastApiUrl;

    // 💡 1. 자바 내장 HttpClient를 'HTTP/1.1' 전용으로 명시해서 생성합니다.
    private final HttpClient httpClient = HttpClient.newBuilder()
            .version(HttpClient.Version.HTTP_1_1)
            .build();

    // 💡 2. 방금 만든 HTTP/1.1 전용 클라이언트를 RestClient에 주입합니다.
    private final RestClient restClient = RestClient.builder()
            .requestFactory(new JdkClientHttpRequestFactory(httpClient))
            .build();

    public OcrResponseDto extractReceiptInfo(String imageUrl) {
        Map<String, String> requestBody = Map.of("image_url", imageUrl);

        try {
            return restClient.post()
                    .uri(fastApiUrl + "/ocr/url")
                    .contentType(MediaType.APPLICATION_JSON)
                    .body(requestBody)
                    .retrieve()
                    .body(OcrResponseDto.class);

        } catch (Exception e) {
            log.error("FastAPI OCR 호출 중 오류 발생: {}", e.getMessage());
            throw new RuntimeException("OCR 서버 통신 실패", e);
        }
    }
}