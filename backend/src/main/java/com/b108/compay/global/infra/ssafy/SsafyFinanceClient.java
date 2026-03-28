package com.b108.compay.global.infra.ssafy;

import lombok.extern.slf4j.Slf4j;

import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClient;

import java.util.HashMap;
import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class SsafyFinanceClient {

    private final RestClient ssafyRestClient;
    private final SsafyErrorMapper ssafyErrorMapper;
    private final ObjectMapper objectMapper;

    @Value("${ssafy.api-key:}")
    private String apiKey;

    /**
     * SSAFY 금융 API POST 호출 (DTO 버전)
     */
    public <T> T post(String path, Object requestBody, Class<T> responseType) {
        Map<String, Object> bodyMap = objectMapper.convertValue(requestBody, Map.class);
        bodyMap.put("apiKey", apiKey);

        try {
            JsonNode responseNode = ssafyRestClient.post()
                    .uri(path)
                    .body(bodyMap)
                    .retrieve()
                    .body(JsonNode.class);

            if (responseNode != null && responseNode.has("responseCode")) {
                ssafyErrorMapper.mapAndThrow(responseNode.get("responseCode").asText());
            }

            return objectMapper.treeToValue(responseNode, responseType);
        } catch (HttpStatusCodeException e) {
            log.error("SSAFY API HttpStatusCodeException: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            ssafyErrorMapper.mapAndThrowByContent(e.getResponseBodyAsString());
            throw new CustomException(ErrorCode.SSAFY_Q1000);
        } catch (CustomException e) {
            throw e;
        } catch (Exception e) {
            log.error("SSAFY API Unhandled Exception: {}", e.getMessage(), e);
            throw new CustomException(ErrorCode.SSAFY_Q1000);
        }
    }

    /**
     * SSAFY 금융 API POST 호출 (공통 Header 포함 버전)
     */
    public <T> T postWithHeader(String path, String apiName, Object requestBody, String userKey, Class<T> responseType) {
        // 공통 헤더 생성
        SsafyHeader header = SsafyHeader.create(apiName, apiKey, userKey);

        // 요청 바디 구성 (Header + Body)
        Map<String, Object> bodyMap = new HashMap<>();
        bodyMap.put("Header", header);

        if (requestBody != null) {
            Map<String, Object> dataFields = objectMapper.convertValue(requestBody, Map.class);
            bodyMap.putAll(dataFields);
        }

        try {
            // [DEBUG] SSAFY API 요청 정보와 서버 시간 출력
            try {
                log.info("SSAFY API POST: {}", path);
                log.info("Server KST Time: {}", java.time.LocalDateTime.now(java.time.ZoneId.of("Asia/Seoul")));
                log.info("Full Request Body: {}", objectMapper.writeValueAsString(bodyMap));
            } catch (Exception e) {
                log.warn("Failed to log debug info: {}", e.getMessage());
            }

            JsonNode responseNode = ssafyRestClient.post()
                    .uri(path)
                    .body(bodyMap)
                    .retrieve()
                    .body(JsonNode.class);

            // 헤더 내의 응답 코드 확인 (H0000이 아니면 에러)
            if (responseNode != null && responseNode.has("Header")) {
                JsonNode headerNode = responseNode.get("Header");
                String resCode = headerNode.get("responseCode").asText();
                if (!"H0000".equals(resCode)) {
                    // Header 응답 메시지를 CustomException으로 매핑하거나 던짐
                    throw new RuntimeException("SSAFY API Error: " + headerNode.get("responseMessage").asText());
                }
            }

            return objectMapper.treeToValue(responseNode, responseType);
        } catch (HttpStatusCodeException e) {
            log.error("SSAFY API (Header) HttpStatusCodeException: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            ssafyErrorMapper.mapAndThrowByContent(e.getResponseBodyAsString());
            throw new CustomException(ErrorCode.SSAFY_Q1000);
        } catch (Exception e) {
            log.error("SSAFY API (Header) Unhandled Exception: {}", e.getMessage(), e);
            if (e instanceof RuntimeException) throw (RuntimeException) e;
            throw new CustomException(ErrorCode.SSAFY_Q1000);
        }
    }
}
