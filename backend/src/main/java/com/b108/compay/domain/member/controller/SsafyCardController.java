package com.b108.compay.domain.member.controller;

import com.b108.compay.domain.member.dto.SsafyCardDto;
import com.b108.compay.domain.member.service.SsafyCardService;
import com.b108.compay.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ssafy/card")
@RequiredArgsConstructor
public class SsafyCardController {

    private final SsafyCardService ssafyCardService;

    /**
     * 카드 상품 등록
     */
    @PostMapping("/product/create")
    public ApiResponse<String> createProduct(@RequestBody SsafyCardDto.ProductRequest request) {
        return ApiResponse.success("SSAFY 카드 상품 등록 성공", ssafyCardService.createCardProduct(request));
    }

    /**
     * 카드 개별 발급
     */
    @PostMapping("/create")
    public ApiResponse<SsafyCardDto.CardRecord> createCard(
            @RequestHeader("userKey") String userKey,
            @RequestBody SsafyCardDto.CreateRequest request) {
        return ApiResponse.success("SSAFY 카드 발급 성공", ssafyCardService.createCard(userKey, request.getCardUniqueNo(), request.getWithdrawalAccountNo()));
    }
}
