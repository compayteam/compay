package com.b.compay.domain.member.controller;

import com.b.compay.domain.member.dto.SsMemberDto;
import com.b.compay.domain.member.service.SsMemberService;
import com.b.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/ss/member")
@RequiredArgsConstructor
@Tag(name = "SS Member API", description = "SS 금융 이용자 계정 관련 API")
public class SsMemberController {

    private final SsMemberService ssMemberService;

    @PostMapping("/register")
    @Operation(summary = "사원 이메일로 SS 계정 생성", description = "기존 사원의 이메일을 사용하여 SS 금융 계정을 생성합니다.")
    public ApiResponse<SsMemberDto.Response> register(@RequestBody Map<String, String> request) {
        String loginId = request.get("loginId");
        return ApiResponse.success("SS 계정 생성 성공", ssMemberService.registerMember(loginId));
    }

    @PostMapping("/search")
    @Operation(summary = "SS 계정 정보 조회", description = "userId(이메일)를 사용하여 SS 금융 계정 정보를 조회합니다.")
    public ApiResponse<SsMemberDto.Response> search(@RequestBody Map<String, String> request) {
        String userId = request.get("userId");
        return ApiResponse.success("SS 계정 조회 성공", ssMemberService.searchMember(userId));
    }
}
