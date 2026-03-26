package com.b108.compay.domain.receipt.controller;

import com.b108.compay.domain.receipt.dto.DownloadUrlResponseDto;
import com.b108.compay.domain.receipt.dto.OcrRequestDto;
import com.b108.compay.domain.receipt.dto.OcrResponseDto;
import com.b108.compay.domain.receipt.dto.PresignedUrlResponseDto;
import com.b108.compay.domain.receipt.dto.ReceiptSaveRequestDto;
import com.b108.compay.domain.receipt.service.ReceiptService;
import com.b108.compay.domain.receipt.service.S3Service;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@Tag(name = "Receipt API", description = "영수증 관련 API")
@RestController
@RequestMapping("/api/v2/receipts")
@RequiredArgsConstructor
public class ReceiptController {

    private final S3Service s3Service;
    private final ReceiptService receiptService;

    @Operation(summary = "Pre-Signed URL 발급", description = "S3에 영수증 이미지를 직접 업로드하기 위한 Pre-Signed URL을 발급합니다.")
    @GetMapping("/presigned-url")
    public ApiResponse<PresignedUrlResponseDto> getPresignedUrl(
            @RequestParam Long requestId,
            @RequestParam(defaultValue = "jpg") String extension) {
        // TODO: JWT 구현 후 수정
        // Long employeeId = Long.parseLong(authentication.getName());

        PresignedUrlResponseDto response = s3Service.generatePresignedUrl(requestId, extension);
        return ApiResponse.success("Pre-Signed URL이 발급되었습니다.", response);
    }

    @Operation(summary = "영수증 저장", description = "S3 업로드 완료 후 imageUrl과 requestId를 서버에 전달하여 영수증 정보를 DB에 저장합니다.")
    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping
    public ApiResponse<Long> saveReceipt(
            @Valid @RequestBody ReceiptSaveRequestDto dto) {
        Long receiptId = receiptService.saveReceipt(dto);
        return ApiResponse.success("영수증이 저장되었습니다.", receiptId);
    }

    @Operation(summary = "OCR 정보 추출", description = "이미지 업로드 후 발급받은 S3 URL을 바탕으로 OCR을 수행합니다.")
    @PostMapping("/extract")
    public ApiResponse<OcrResponseDto> extractReceipt(
            @Valid @RequestBody OcrRequestDto dto) {
        OcrResponseDto response = receiptService.extractReceiptInfo(dto);
        return ApiResponse.success("OCR 정보가 추출되었습니다.", response);
    }

    @Operation(summary = "영수증 이미지 다운로드 URL 발급",
               description = "requestId 기준으로 S3에 저장된 영수증 이미지를 직접 다운로드할 수 있는 Pre-Signed URL을 발급합니다.")
    @GetMapping("/{requestId}/presigned-url")
    public ApiResponse<DownloadUrlResponseDto> getDownloadUrl(
            @PathVariable Long requestId) {
        // TODO: JWT 구현 후 권한 체크 추가
        // Long employeeId = Long.parseLong(authentication.getName());

        String downloadUrl = receiptService.getDownloadUrl(requestId);
        return ApiResponse.success("다운로드 URL이 발급되었습니다.",
                DownloadUrlResponseDto.builder().downloadUrl(downloadUrl).build());
    }
}
