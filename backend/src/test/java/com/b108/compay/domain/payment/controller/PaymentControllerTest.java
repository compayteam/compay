package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.PaymentHistoryListResponseDto;
import com.b108.compay.domain.payment.dto.PaymentQrRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrResponseDto;
import com.b108.compay.domain.payment.service.PaymentHistoryService;
import com.b108.compay.domain.payment.service.PaymentQrService;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.time.ZoneOffset;
import java.util.List;

import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = PaymentController.class, excludeAutoConfiguration = {
        org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration.class,
        org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration.class
})
@org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc(addFilters = false)
class PaymentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private PaymentQrService paymentQrService;

    @MockBean
    private PaymentHistoryService paymentHistoryService;

    @MockBean
    private com.b108.compay.domain.payment.service.PaymentService paymentService;

    // ─── 기존 QR 테스트 ─────────────────────────────────────────

    @Test
    @DisplayName("결제 QR 생성 성공")
    void generateQr_Success() throws Exception {
        Long employeeId = 1L;
        String token = "valid_token";
        PaymentQrRequestDto request = new PaymentQrRequestDto(token);
        PaymentQrResponseDto response = PaymentQrResponseDto.builder()
                .qrId("QR_12345")
                .qrPayload("pay://QR_12345")
                .expiresInSeconds(60)
                .expiresAt(LocalDateTime.now().plusSeconds(60))
                .build();

        given(paymentQrService.generateQr(eq(employeeId), any(PaymentQrRequestDto.class)))
                .willReturn(response);

        mockMvc.perform(post("/api/v2/payments/qr")
                        .param("employeeId", employeeId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.message").value("결제 QR이 생성되었습니다."))
                .andExpect(jsonPath("$.data.qrId").value("QR_12345"))
                .andExpect(jsonPath("$.data.qrPayload").value("pay://QR_12345"));
    }

    @Test
    @DisplayName("유효하지 않은 토큰으로 QR 생성 시도 시 401 반환")
    void generateQr_InvalidToken() throws Exception {
        Long employeeId = 1L;
        PaymentQrRequestDto request = new PaymentQrRequestDto("invalid_token");

        given(paymentQrService.generateQr(eq(employeeId), any(PaymentQrRequestDto.class)))
                .willThrow(new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));

        mockMvc.perform(post("/api/v2/payments/qr")
                        .param("employeeId", employeeId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }

    // ─── 결제 내역 조회 테스트 ──────────────────────────────────

    @Test
    @DisplayName("결제 내역 조회 성공 - 기본 파라미터")
    void getTransactionHistory_Success() throws Exception {
        Long employeeId = 1L;

        PaymentHistoryListResponseDto.TransactionItemDto item =
                PaymentHistoryListResponseDto.TransactionItemDto.builder()
                        .requestId(9001L)
                        .merchantName("스타벅스")
                        .amount(12000L)
                        .status("APPROVED")
                        .categoryName("식비")
                        .approvedAt(OffsetDateTime.of(2026, 3, 4, 12, 10, 10, 0, ZoneOffset.UTC))
                        .build();

        PaymentHistoryListResponseDto response = PaymentHistoryListResponseDto.builder()
                .content(List.of(item))
                .page(0)
                .size(20)
                .totalElements(1)
                .totalPages(1)
                .build();

        given(paymentHistoryService.getTransactionHistory(
                eq(employeeId), isNull(), isNull(), isNull(), eq(0), eq(20)))
                .willReturn(response);

        mockMvc.perform(get("/api/v2/payments/")
                        .param("employeeId", employeeId.toString()))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("결제 내역 조회에 성공했습니다."))
                .andExpect(jsonPath("$.data.content[0].request_id").value(9001))
                .andExpect(jsonPath("$.data.content[0].merchant_name").value("스타벅스"))
                .andExpect(jsonPath("$.data.content[0].amount").value(12000))
                .andExpect(jsonPath("$.data.content[0].status").value("APPROVED"))
                .andExpect(jsonPath("$.data.page").value(0))
                .andExpect(jsonPath("$.data.size").value(20));
    }

    @Test
    @DisplayName("결제 내역 조회 성공 - 날짜 및 카테고리 필터")
    void getTransactionHistory_WithFilters() throws Exception {
        Long employeeId = 1L;

        PaymentHistoryListResponseDto response = PaymentHistoryListResponseDto.builder()
                .content(List.of())
                .page(0)
                .size(20)
                .totalElements(0)
                .totalPages(0)
                .build();

        given(paymentHistoryService.getTransactionHistory(
                eq(employeeId),
                eq(LocalDate.of(2026, 3, 1)),
                eq(LocalDate.of(2026, 3, 31)),
                eq("2"),
                eq(0),
                eq(20)))
                .willReturn(response);

        mockMvc.perform(get("/api/v2/payments/")
                        .param("employeeId", employeeId.toString())
                        .param("from", "2026-03-01")
                        .param("to", "2026-03-31")
                        .param("categoryId", "2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.total_elements").value(0));
    }

    @Test
    @DisplayName("잘못된 날짜 형식 입력 시 400 반환")
    void getTransactionHistory_InvalidDateFormat_Returns400() throws Exception {
        mockMvc.perform(get("/api/v2/payments/")
                        .param("employeeId", "1")
                        .param("from", "2026/03/01")) // 잘못된 형식
                .andExpect(status().isBadRequest());
    }

    @Test
    @DisplayName("from > to 역순 날짜 입력 시 400 반환")
    void getTransactionHistory_FromAfterTo_Returns400() throws Exception {
        given(paymentHistoryService.getTransactionHistory(
                eq(1L),
                eq(LocalDate.of(2026, 3, 31)),
                eq(LocalDate.of(2026, 3, 1)),
                isNull(), eq(0), eq(20)))
                .willThrow(new CustomException(ErrorCode.INVALID_PARAMETER));

        mockMvc.perform(get("/api/v2/payments/")
                        .param("employeeId", "1")
                        .param("from", "2026-03-31")
                        .param("to", "2026-03-01"))
                .andExpect(status().isBadRequest());
    }
}
