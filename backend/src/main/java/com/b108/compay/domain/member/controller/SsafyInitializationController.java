package com.b108.compay.domain.member.controller;

import com.b108.compay.domain.member.service.SsafyInitializationService;
import com.b108.compay.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/ssafy")
@RequiredArgsConstructor
public class SsafyInitializationController {

    private final SsafyInitializationService ssafyInitializationService;

    @PostMapping("/initialize")
    public ApiResponse<String> initialize() {
        ssafyInitializationService.initializeAll();
        return ApiResponse.success("전체 자동화 및 초기화 완료", "All systems initialized successfully.");
    }
}
