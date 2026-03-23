package com.b108.compay.domain.card.dto;

import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class CardRegisterResponseDto {

    private Long cardId;
    private String maskedCardNumber;
    private boolean isActive;
    private LocalDateTime createdAt;
}
