package com.b108.compay.domain.auth.controller;

import com.b108.compay.domain.auth.dto.LoginRequestDto;
import com.b108.compay.domain.auth.dto.LoginResponseDto;
import com.b108.compay.domain.auth.service.AuthService;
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

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = AuthController.class, excludeAutoConfiguration = {
        org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration.class,
        org.springframework.boot.autoconfigure.security.servlet.UserDetailsServiceAutoConfiguration.class
})
@org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc(addFilters = false)
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private AuthService authService;

    @Test
    @DisplayName("로그인 API 성공")
    void login_Success() throws Exception {
        // given
        LoginRequestDto request = new LoginRequestDto("user123", "pass");

        LoginResponseDto.EmployeeDto employeeDto = LoginResponseDto.EmployeeDto.builder()
                .employeeId(1L)
                .loginId("user123")
                .name("홍길동")
                .role("EMPLOYEE")
                .build();

        LoginResponseDto response = LoginResponseDto.builder()
                .accessToken("token")
                .refreshToken("refresh")
                .employee(employeeDto)
                .build();

        given(authService.login(any(LoginRequestDto.class))).willReturn(response);

        // when & then
        mockMvc.perform(post("/api/v2/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("로그인에 성공했습니다."))
                .andExpect(jsonPath("$.data.accessToken").value("token"))
                .andExpect(jsonPath("$.data.employee.loginId").value("user123"));
    }

    @Test
    @DisplayName("로그인 API 실패 - 로그인 정보 불일치")
    void login_InvalidCredentials() throws Exception {
        // given
        LoginRequestDto request = new LoginRequestDto("user", "wrong");
        given(authService.login(any(LoginRequestDto.class)))
                .willThrow(new CustomException(ErrorCode.INVALID_CREDENTIALS));

        // when & then
        mockMvc.perform(post("/api/v2/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isUnauthorized());
    }

    @Test
    @DisplayName("로그인 API 실패 - 정지된 계정")
    void login_AccountBlocked() throws Exception {
        // given
        LoginRequestDto request = new LoginRequestDto("user", "pass");
        given(authService.login(any(LoginRequestDto.class)))
                .willThrow(new CustomException(ErrorCode.ACCOUNT_BLOCKED));

        // when & then
        mockMvc.perform(post("/api/v2/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isForbidden());
    }
}
