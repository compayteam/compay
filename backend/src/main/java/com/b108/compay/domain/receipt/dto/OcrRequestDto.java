package com.b108.compay.domain.receipt.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
public class OcrRequestDto {

    @NotNull
//    @JsonProperty("request_id")
    private Long requestId;

    @NotBlank
//    @JsonProperty("image_url")
    private String imageUrl;
}
