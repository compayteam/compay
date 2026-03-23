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
        private Long limit;
        private Long used;
        private Long remaining;
    }
}
