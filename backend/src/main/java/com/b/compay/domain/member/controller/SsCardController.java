package com.b.compay.domain.member.controller;

import com.b.compay.domain.member.dto.SsCardDto;
import com.b.compay.domain.member.service.SsCardService;
import com.b.compay.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/ss/card")
@RequiredArgsConstructor
public class SsCardController {

    private final SsCardService ssCardService;

    /**
     * 카드 상품 등록
     */
    @PostMapping("/product/create")
    public ApiResponse<String> createProduct(@RequestBody SsCardDto.ProductRequest request) {
        return ApiResponse.success("SS 카드 상품 등록 성공", ssCardService.createCardProduct(request));
    }

    /**
     * 카드 개별 발급
     */
    @PostMapping("/create")
    public ApiResponse<SsCardDto.CardRecord> createCard(
            @RequestHeader("userKey") String userKey,
            @RequestBody SsCardDto.CreateRequest request) {
        return ApiResponse.success("SS 카드 발급 성공", ssCardService.createCard(userKey, request.getCardUniqueNo(), request.getWithdrawalAccountNo()));
    }
}
