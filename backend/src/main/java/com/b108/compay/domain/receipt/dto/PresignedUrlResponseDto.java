package com.b108.compay.domain.receipt.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class PresignedUrlResponseDto {

    @JsonProperty("presigned_url")
    private String presignedUrl;

    @JsonProperty("image_url")
    private String imageUrl;
}
