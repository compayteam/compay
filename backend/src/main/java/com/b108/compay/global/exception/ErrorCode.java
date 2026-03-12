package com.b108.compay.global.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public enum ErrorCode {

    // PIN 관련
    INVALID_PIN_FORMAT(HttpStatus.BAD_REQUEST, "PIN은 6자리 숫자여야 합니다."),

    // 인증 관련
    FIRST_LOGIN_REQUIRED(HttpStatus.FORBIDDEN, "최초 로그인 상태가 아닙니다."),

    // 직원 관련
    EMPLOYEE_NOT_FOUND(HttpStatus.NOT_FOUND, "직원 정보를 찾을 수 없습니다.");

    private final HttpStatus httpStatus;
    private final String message;

    ErrorCode(HttpStatus httpStatus, String message) {
        this.httpStatus = httpStatus;
        this.message = message;
    }
}
