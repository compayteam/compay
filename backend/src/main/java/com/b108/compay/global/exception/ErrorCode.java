package com.b108.compay.global.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public enum ErrorCode {

    // PIN 관련
    INVALID_PIN_FORMAT(HttpStatus.BAD_REQUEST, "PIN은 6자리 숫자여야 합니다."),
    INVALID_PIN(HttpStatus.UNAUTHORIZED, "PIN 번호가 올바르지 않습니다."),
    SAME_PIN(HttpStatus.BAD_REQUEST, "기존에 사용하던 PIN 번호와 동일합니다."),

    // 인증 관련
    FIRST_LOGIN_REQUIRED(HttpStatus.FORBIDDEN, "최초 로그인 상태가 아닙니다."),
    INVALID_CREDENTIALS(HttpStatus.UNAUTHORIZED, "로그인 정보가 올바르지 않습니다."),
    ACCOUNT_BLOCKED(HttpStatus.FORBIDDEN, "계정이 차단되었습니다. 관리자에게 문의해 주세요."),
    PASSWORD_MISMATCH(HttpStatus.BAD_REQUEST, "새로운 비밀번호 확인값이 일치하지 않습니다."),
    INVALID_PASSWORD_FORMAT(HttpStatus.BAD_REQUEST, "비밀번호 형식이 올바르지 않습니다."),

    // 결제 인증 관련
    PASSKEY_NOT_REGISTERED(HttpStatus.BAD_REQUEST, "PIN 등록이 필요합니다."),
    INVALID_PASSKEY(HttpStatus.UNAUTHORIZED, "인증에 실패했습니다."),
    UNSUPPORTED_AUTH_TYPE(HttpStatus.BAD_REQUEST, "지원하지 않는 인증 방식입니다."),
    PAYMENT_AUTH_REQUIRED(HttpStatus.UNAUTHORIZED, "결제 인증 토큰이 필요합니다."),
    PAYMENT_AUTH_EXPIRED(HttpStatus.UNAUTHORIZED, "결제 인증 토큰이 만료되었습니다."),
    PAYMENT_AUTH_INVALID(HttpStatus.UNAUTHORIZED, "유효하지 않은 결제 인증 토큰입니다."),
    PAYMENT_BLOCKED(HttpStatus.FORBIDDEN, "결제가 차단된 사용자입니다."),

    // 직원 관련
    EMPLOYEE_NOT_FOUND(HttpStatus.NOT_FOUND, "직원 정보를 찾을 수 없습니다."),

    // 패스키 관련
    PASSKEY_NOT_FOUND(HttpStatus.NOT_FOUND, "등록된 패스키가 없습니다."),
    EXPIRED_CHALLENGE(HttpStatus.UNAUTHORIZED, "만료된 인증 요청입니다."),
    INVALID_SIGNATURE(HttpStatus.UNAUTHORIZED, "유효하지 않은 서명입니다."),
    BIOMETRIC_VERIFICATION_FAILED(HttpStatus.INTERNAL_SERVER_ERROR, "지문 인증 검증 중 오류가 발생했습니다."),

    // 결제 내역 관련
    TRANSACTION_NOT_FOUND(HttpStatus.NOT_FOUND, "결제 내역을 찾을 수 없습니다."),
    FORBIDDEN(HttpStatus.FORBIDDEN, "접근 권한이 없습니다."),
    INVALID_TRANSACTION_GROUP(HttpStatus.BAD_REQUEST, "요청한 결제 내역들이 동일한 결제 요청에 속하지 않습니다."),

    // 카드 관련
    CONSENT_REQUIRED(HttpStatus.BAD_REQUEST, "개인카드 사용 동의가 필요합니다."),
    INVALID_CARD_INFO(HttpStatus.BAD_REQUEST, "카드 정보가 올바르지 않습니다."),
    FDS_BLOCKED(HttpStatus.FORBIDDEN, "정책상 허용되지 않는 결제입니다."),

    // SSAFY 관련
    ALREADY_EXISTS_EMAIL(HttpStatus.BAD_REQUEST, "이미 존재하는 아이디입니다."),
    MISSING_PARAMETER(HttpStatus.BAD_REQUEST, "아이디 입력이 필요합니다."),
    SSAFY_E4001(HttpStatus.BAD_REQUEST, "빈 데이터이거나 형식에 맞지 않는 데이터입니다."),
    SSAFY_E4004(HttpStatus.BAD_REQUEST, "존재하지 않는 API KEY입니다."),
    SSAFY_Q1000(HttpStatus.INTERNAL_SERVER_ERROR, "서버 에러입니다."),
    SSAFY_Q1001(HttpStatus.BAD_REQUEST, "요청 본문의 형식이 잘못되었습니다. JSON 형식 또는 데이터 타입을 확인해 주세요."),

    // SSAFY 관련
    ALREADY_EXISTS_EMAIL(HttpStatus.BAD_REQUEST, "이미 존재하는 아이디입니다."),
    MISSING_PARAMETER(HttpStatus.BAD_REQUEST, "아이디 입력이 필요합니다."),
    SSAFY_E4001(HttpStatus.BAD_REQUEST, "빈 데이터이거나 형식에 맞지 않는 데이터입니다."),
    SSAFY_E4004(HttpStatus.BAD_REQUEST, "존재하지 않는 API KEY입니다."),
    SSAFY_Q1000(HttpStatus.INTERNAL_SERVER_ERROR, "서버 에러입니다."),
    SSAFY_Q1001(HttpStatus.BAD_REQUEST, "요청 본문의 형식이 잘못되었습니다. JSON 형식 또는 데이터 타입을 확인해 주세요."),

    // 공통
    INVALID_PARAMETER(HttpStatus.BAD_REQUEST, "요청 값이 올바르지 않습니다.");

    private final HttpStatus httpStatus;
    private final String message;

    ErrorCode(HttpStatus httpStatus, String message) {
        this.httpStatus = httpStatus;
        this.message = message;
    }
}
