package com.b108.compay.domain.payment.dto;

import lombok.Builder;
import lombok.Getter;

import java.util.List;

@Getter
@Builder
public class BalanceResponseDto {
    private String month;
    private List<CategoryBalanceDto> categories;

    @Getter
    @Builder
    public static class CategoryBalanceDto {
        private String category;
        
        // 일일 한도 정보
        private Long dailyLimit;
        private Long dailyUsed;
        private Long dailyRemaining;

        // 월간 한도 정보
        private Long monthlyLimit;
        private Long monthlyUsed;
        private Long monthlyRemaining;
    }
}
