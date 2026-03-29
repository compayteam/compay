package com.b108.compay.domain.card.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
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
        @JsonProperty("isActive")
        private boolean isActive;
        private LocalDateTime createdAt;
    }
}
