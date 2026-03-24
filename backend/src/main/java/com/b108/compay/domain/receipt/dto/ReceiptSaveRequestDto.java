package com.b108.compay.domain.receipt.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class ReceiptSaveRequestDto {

    @NotNull
    @JsonProperty("request_id")
    private Long requestId;

    @NotBlank
    @JsonProperty("image_url")
    private String imageUrl;
}
