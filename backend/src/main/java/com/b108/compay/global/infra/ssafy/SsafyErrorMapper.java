package com.b108.compay.global.infra.ssafy;

import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import org.springframework.stereotype.Component;

@Component
public class SsafyErrorMapper {

    /**
     * SSAFY 응답 코드를 기반으로 적절한 CustomException을 던짐
     */
    public void mapAndThrow(String responseCode) {
        if (responseCode == null) {
            return;
        }

        switch (responseCode) {
            case "E4002" -> throw new CustomException(ErrorCode.ALREADY_EXISTS_EMAIL);
            case "E4001" -> throw new CustomException(ErrorCode.SSAFY_E4001);
            case "E4004" -> throw new CustomException(ErrorCode.SSAFY_E4004);
            case "Q1001" -> throw new CustomException(ErrorCode.SSAFY_Q1001);
            default -> throw new CustomException(ErrorCode.SSAFY_Q1000);
        }
    }

    /**
     * 에러 메시지 원문에 포함된 코드를 해석하여 예외를 던짐 (백업용)
     */
    public void mapAndThrowByContent(String content) {
        if (content == null) return;
        if (content.contains("E4002")) {
            throw new CustomException(ErrorCode.ALREADY_EXISTS_EMAIL);
        } else if (content.contains("E4001")) {
            throw new CustomException(ErrorCode.SSAFY_E4001);
        } else if (content.contains("E4004")) {
            throw new CustomException(ErrorCode.SSAFY_E4004);
        } else if (content.contains("Q1001")) {
            throw new CustomException(ErrorCode.SSAFY_Q1001);
        }
        throw new CustomException(ErrorCode.SSAFY_Q1000);
    }
}
