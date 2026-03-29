package com.b108.compay.domain.card.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class CardRegisterResponseDto {

    private Long cardId;
    private String maskedCardNumber;
    @JsonProperty("isActive")
    private boolean isActive;
    private LocalDateTime createdAt;
}
