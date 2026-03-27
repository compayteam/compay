package com.b108.compay.domain.receipt.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@NoArgsConstructor
public class ReceiptSaveRequestDto {

    @NotNull(message = "요청 ID(requestId)는 필수입니다.")
//    @JsonProperty("request_id")
    private Long requestId;

    @NotNull(message = "이미지 URL(또는 S3 키)은 필수입니다.")
//    @JsonProperty("image_url")
    private String imageUrl;

    @NotBlank(message = "가맹점명은 필수입니다.")
    private String storeName;

    @NotNull(message = "영수증 총 금액은 필수입니다.")
    private Integer receiptTotalAmount;

    // 결제 일시 (프론트엔드에서 "yyyy-MM-dd HH:mm:ss" 형태로 넘겨줌)
    // 영수증에 날짜가 없을 수도 있으니 NotBlank는 생략하거나 기획에 맞게 조절하세요.
    private String receiptDate;

    // FastAPI에서 받은 OCR 원본 JSON 문자열
    // 프론트엔드에서 JSON.stringify()로 묶어서 보내주면 아주 깔끔합니다.
    private String ocrRawDataJson;
}
