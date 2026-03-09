package com.b108.compay.global.common;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@Tag(name = "Main API", description = "서버 상태 확인 및 로드밸런서 헬스체크용 API")
@RestController
public class MainController {

    @Operation(summary = "서버 헬스 체크", description = "서버가 정상 동작 확인")
    @GetMapping("/")
    public String healthCheck() {
        return "🚀 Compay Server is running perfectly!";
    }

    @Operation(summary = "API 통신 테스트", description = "테스트용 엔드포인트")
    @GetMapping("/api/test")
    public String testApi() {
        return "API connection is successful!";
    }
}