package com.b108.compay.domain.card.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Builder
public class CardListResponseDto {

    private List<CardInfoDto> cards;
    private int totalCount;

    @Getter
    @Builder
    public static class CardInfoDto {
        private Long cardId;
        private String cardName;
        private String maskedCardNumber;
        private boolean isActive;
        private LocalDateTime createdAt;
    }
}
