package com.b108.compay.domain.payment.dto;

/**
 * 룰 엔진 판단 결과
 * - PASS                 : 정상, 결제 진행
 * - REQUIRES_ADDITIONAL_AUTH : 추가 인증 필요 (FDS 플래그 세팅 후 계속)
 * - BLOCK                : 결제 즉시 차단
 */
public enum RuleResult {
    PASS,
    REQUIRES_ADDITIONAL_AUTH,
    BLOCK
}
