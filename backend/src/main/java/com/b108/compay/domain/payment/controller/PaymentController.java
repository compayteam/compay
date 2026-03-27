package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.PaymentHistoryListResponseDto;
import com.b108.compay.domain.payment.dto.PaymentApproveRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrResponseDto;
import com.b108.compay.domain.payment.service.PaymentHistoryService;
import com.b108.compay.domain.payment.service.PaymentQrService;
import com.b108.compay.domain.payment.service.PaymentService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import com.b108.compay.domain.payment.dto.PaymentDetailResponseDto;
import com.b108.compay.domain.payment.dto.PaymentPendingResponseDto;
import com.b108.compay.domain.payment.dto.PaymentRejectRequestDto;

@Tag(name = "Payment API", description = "결제 관련 API")
@RestController
@RequestMapping("/api/v2/payments")
@RequiredArgsConstructor
@Validated
public class PaymentController {

    private final PaymentQrService paymentQrService;
    private final PaymentHistoryService paymentHistoryService;
    private final PaymentService paymentService;

    @Operation(summary = "결제 QR 생성", description = "결제 인증 토큰을 사용하여 결제용 QR 코드를 생성합니다.")
    @ResponseStatus(HttpStatus.CREATED)
    @PostMapping("/qr")
    public ApiResponse<PaymentQrResponseDto> generateQr(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 삭제
            @Valid @RequestBody PaymentQrRequestDto request) {
        // TODO: JWT 구현 후 수정
        // JWT 구현 후 → Long employeeId = Long.parseLong(authentication.getName());

        PaymentQrResponseDto response = paymentQrService.generateQr(employeeId, request);

        return ApiResponse.success("결제 QR이 생성되었습니다.", response);
    }

    @Operation(summary = "결제 내역 조회", description = "로그인한 사용자의 결제 내역을 최신순으로 조회합니다. APPROVED 상태만 반환됩니다.")
    @GetMapping("/")
    public ApiResponse<PaymentHistoryListResponseDto> getTransactionHistory(
            // JWT 구현 후 → Authentication authentication
            @RequestParam("employeeId") Long employeeId, // JWT 구현 후 → 지우기
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) String categoryId,
            @RequestParam(defaultValue = "0") @Min(0) int page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) int size) {
        // TODO: JWT 구현 후 수정
        // Long employeeId = Long.parseLong(authentication.getName());

        PaymentHistoryListResponseDto response = paymentHistoryService.getTransactionHistory(employeeId, from, to,
                categoryId, page, size);

        return ApiResponse.success("결제 내역 조회에 성공했습니다.", response);
    }

    @Operation(summary = "결제 상세 조회", description = "결제 내역(단건 및 복합 결제)의 상세 정보를 조회합니다.")
    @GetMapping("/{transactionIds}")
    public ApiResponse<PaymentDetailResponseDto> getTransactionDetail(
            @RequestParam("employeeId") Long employeeId, // TODO: JWT 구현 후 삭제
            @PathVariable List<Long> transactionIds) {
        // TODO: JWT 구현 후 수정
        // Long employeeId = Long.parseLong(authentication.getName());

        PaymentDetailResponseDto response = paymentHistoryService.getTransactionDetail(employeeId, transactionIds);
        return ApiResponse.success("결제 상세 조회에 성공했습니다.", response);
    }

    @Operation(summary = "결제 승인", description = "사용자가 결제 요청을 최종 승인합니다. 잔액에 따라 분할 결제가 발생할 수 있습니다.")
    @PostMapping("/approve")
    public ApiResponse<Void> approvePayment(
            @RequestParam("employeeId") Long employeeId, // TODO: JWT 구현 후 삭제
            @Valid @RequestBody PaymentApproveRequestDto dto) {

        paymentService.approvePayment(employeeId, dto);

        return ApiResponse.success("결제가 승인되었습니다.", null);
    }

    @Operation(summary = "추가 인증 대기 결제 조회", description = "FDS에 의해 추가 인증이 필요한 최신 결제 요청을 조회합니다.")
    @GetMapping("/fds/pending")
    public ApiResponse<PaymentPendingResponseDto> getPendingAuthPayment(
            @RequestParam("employeeId") Long employeeId) { // TODO: JWT 구현 후 삭제

        PaymentPendingResponseDto response = paymentService.getPendingAuthPayment(employeeId);
        return ApiResponse.success("추가 인증 대기 결제 조회에 성공했습니다.", response);
    }

    @Operation(summary = "결제 거절", description = "사용자가 결제 요청을 거절하거나 추가 인증 실패 시 결제를 취소합니다.")
    @PostMapping("/reject")
    public ApiResponse<Void> rejectPayment(
            @RequestParam("employeeId") Long employeeId, // TODO: JWT 구현 후 삭제
            @Valid @RequestBody PaymentRejectRequestDto dto) {

        paymentService.rejectPayment(employeeId, dto.getRequestId());

        return ApiResponse.success("결제가 거절되었습니다.", null);
    }

    //테스트 용 엔드포인트
    @Operation(summary = "결제 취소", description = "결제 건을 취소합니다. Outbox 패턴을 통해 비동기 처리됩니다.")
    @PostMapping("/{transactionId}/cancel")
    public ApiResponse<Void> cancelPayment(
            @PathVariable Long transactionId) {

        paymentService.cancelPayment(transactionId);

        return ApiResponse.success("결제 취소가 요청되었습니다.", null);
    }
}
