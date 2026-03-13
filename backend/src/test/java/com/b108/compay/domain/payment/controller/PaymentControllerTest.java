package com.b108.compay.domain.payment.controller;

import com.b108.compay.domain.payment.dto.PaymentQrRequestDto;
import com.b108.compay.domain.payment.dto.PaymentQrResponseDto;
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

import java.time.LocalDateTime;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.BDDMockito.given;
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

    @Test
    @DisplayName("결제 QR 생성 성공")
    void generateQr_Success() throws Exception {
        // given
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

        // when & then
        mockMvc.perform(post("/api/v1/payments/qr")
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
        // given
        Long employeeId = 1L;
        PaymentQrRequestDto request = new PaymentQrRequestDto("invalid_token");

        given(paymentQrService.generateQr(eq(employeeId), any(PaymentQrRequestDto.class)))
                .willThrow(new CustomException(ErrorCode.PAYMENT_AUTH_INVALID));

        // when & then
        mockMvc.perform(post("/api/v1/payments/qr")
                        .param("employeeId", employeeId.toString())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }
}
