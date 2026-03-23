package com.b108.compay.domain.receipt.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class DownloadUrlResponseDto {

    @JsonProperty("download_url")
    private String downloadUrl;
}
