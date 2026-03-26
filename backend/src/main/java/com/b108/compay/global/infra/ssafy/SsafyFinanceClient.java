package com.b108.compay.global.infra.ssafy;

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

@Component
@RequiredArgsConstructor
public class SsafyFinanceClient {

    private final RestClient ssafyRestClient;
    private final SsafyErrorMapper ssafyErrorMapper;
    private final ObjectMapper objectMapper;

    @Value("${ssafy.api-key}")
    private String apiKey;

    /**
     * SSAFY 금융 API POST 호출 (DTO 버전)
     */
    public <T> T post(String path, Object requestBody, Class<T> responseType) {
        // requestBody를 Map으로 변환하여 apiKey 주입
        Map<String, Object> bodyMap = objectMapper.convertValue(requestBody, Map.class);
        bodyMap.put("apiKey", apiKey);

        try {
            // 응답을 일단 JsonNode로 받아서 responseCode 확인
            JsonNode responseNode = ssafyRestClient.post()
                    .uri(path)
                    .body(bodyMap)
                    .retrieve()
                    .body(JsonNode.class);

            if (responseNode != null && responseNode.has("responseCode")) {
                ssafyErrorMapper.mapAndThrow(responseNode.get("responseCode").asText());
            }

            // 정상 응답 DTO 매핑
            return objectMapper.treeToValue(responseNode, responseType);

        } catch (HttpStatusCodeException e) {
            ssafyErrorMapper.mapAndThrowByContent(e.getResponseBodyAsString());
            throw new CustomException(ErrorCode.SSAFY_Q1000);
        } catch (CustomException e) {
            throw e;
        } catch (Exception e) {
            throw new CustomException(ErrorCode.SSAFY_Q1000);
        }
    }
}
