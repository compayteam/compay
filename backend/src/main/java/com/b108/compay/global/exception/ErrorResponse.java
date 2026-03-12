package com.b108.compay.global.exception;

import com.fasterxml.jackson.annotation.JsonInclude;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
@JsonInclude(JsonInclude.Include.ALWAYS)
public class ErrorResponse {

    private String errorCode;
    private String message;
    private Object data;

    public static ErrorResponse of(ErrorCode errorCode) {
        return ErrorResponse.builder()
                .errorCode(errorCode.name())
                .message(errorCode.getMessage())
                .data(null)
                .build();
    }
}
