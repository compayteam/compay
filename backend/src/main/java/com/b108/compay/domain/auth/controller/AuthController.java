package com.b108.compay.domain.auth.controller;

import com.b108.compay.domain.auth.dto.ChangePasswordRequestDto;
import com.b108.compay.domain.auth.dto.ChangePasswordResponseDto;
import com.b108.compay.domain.auth.dto.LoginRequestDto;
import com.b108.compay.domain.auth.dto.LoginResponseDto;
import com.b108.compay.domain.auth.service.AuthService;
import com.b108.compay.global.common.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v2/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<LoginResponseDto>> login(@RequestBody LoginRequestDto request) {
        LoginResponseDto response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("로그인에 성공했습니다.", response));
    }

    @PutMapping("/first-password")
    public ResponseEntity<ApiResponse<ChangePasswordResponseDto>> changeFirstPassword(
            @Valid @RequestBody ChangePasswordRequestDto request) {
        ChangePasswordResponseDto response = authService.changeFirstPassword(request);
        return ResponseEntity.ok(ApiResponse.success("비밀번호가 재설정되었습니다.", response));
    }
}
