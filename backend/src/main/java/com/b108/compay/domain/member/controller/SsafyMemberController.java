package com.b108.compay.domain.member.controller;

import com.b108.compay.domain.member.dto.SsafyMemberDto;
import com.b108.compay.domain.member.service.SsafyMemberService;
import com.b108.compay.global.common.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/ssafy/member")
@RequiredArgsConstructor
@Tag(name = "SSAFY Member API", description = "SSAFY 금융 이용자 계정 관련 API")
public class SsafyMemberController {

    private final SsafyMemberService ssafyMemberService;

    @PostMapping("/register")
    @Operation(summary = "사원 이메일로 SSAFY 계정 생성", description = "기존 사원의 이메일을 사용하여 SSAFY 금융 계정을 생성합니다.")
    public ApiResponse<SsafyMemberDto.Response> register(@RequestBody Map<String, String> request) {
        String loginId = request.get("loginId");
        return ApiResponse.success("SSAFY 계정 생성 성공", ssafyMemberService.registerMember(loginId));
    }

    @PostMapping("/search")
    @Operation(summary = "SSAFY 계정 정보 조회", description = "userId(이메일)를 사용하여 SSAFY 금융 계정 정보를 조회합니다.")
    public ApiResponse<SsafyMemberDto.Response> search(@RequestBody Map<String, String> request) {
        String userId = request.get("userId");
        return ApiResponse.success("SSAFY 계정 조회 성공", ssafyMemberService.searchMember(userId));
    }
}
