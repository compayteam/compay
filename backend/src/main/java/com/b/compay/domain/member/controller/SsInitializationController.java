package com.b.compay.domain.member.controller;

import com.b.compay.domain.member.service.SsInitializationService;
import com.b.compay.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/ss")
@RequiredArgsConstructor
public class SsInitializationController {

    private final SsInitializationService ssInitializationService;

    @PostMapping("/initialize")
    public ApiResponse<String> initialize() {
        ssInitializationService.initializeAll();
        return ApiResponse.success("전체 자동화 및 초기화 완료", "All systems initialized successfully.");
    }
}
