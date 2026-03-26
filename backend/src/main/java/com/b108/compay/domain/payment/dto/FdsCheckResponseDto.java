package com.b108.compay.domain.payment.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.util.List;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FdsCheckResponseDto {
    private String message;
    private Data data;

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class Data {
        private String result; // PASS, BLOCKED, SUSPICIOUS
        private String action; // ALLOW, BLOCK, REQUIRES_ADDITIONAL_AUTH
        private List<MatchedRule> matchedRules;
        private RequiredAuthentication requiredAuthentication;
    }

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class MatchedRule {
        private String ruleCode;
        private String ruleName;
        private String message;
    }

    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class RequiredAuthentication {
        private String type; // e.g., PIN
        private String reason;
    }
}
