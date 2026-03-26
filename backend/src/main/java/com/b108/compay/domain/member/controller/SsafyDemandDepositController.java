package com.b108.compay.domain.member.controller;

import com.b108.compay.domain.member.dto.SsafyDemandDepositDto;
import com.b108.compay.domain.member.service.SsafyDemandDepositService;
import com.b108.compay.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/ssafy/deposit")
@RequiredArgsConstructor
public class SsafyDemandDepositController {

    private final SsafyDemandDepositService ssafyDemandDepositService;

    /**
     * 상품 등록
     */
    @PostMapping("/create")
    public ApiResponse<SsafyDemandDepositDto.Record> createProduct(@RequestBody SsafyDemandDepositDto.CreateRequest request) {
        return ApiResponse.success("SSAFY 수시입출금 상품 등록 성공", ssafyDemandDepositService.createDepositProduct(request));
    }

    /**
     * 상품 목록 조회
     */
    @GetMapping("/list")
    public ApiResponse<List<SsafyDemandDepositDto.Record>> getProductList() {
        return ApiResponse.success("SSAFY 수시입출금 상품 목록 조회 성공", ssafyDemandDepositService.getDepositProductList());
    }

    /**
     * 계좌 개설
     */
    @PostMapping("/account/create")
    public ApiResponse<SsafyDemandDepositDto.AccountRecord> createAccount(
            @RequestHeader("userKey") String userKey,
            @RequestBody SsafyDemandDepositDto.AccountCreateRequest request) {
        return ApiResponse.success("SSAFY 수시입출금 계좌 개설 성공", ssafyDemandDepositService.createAccount(userKey, request.getAccountTypeUniqueNo()));
    }

    /**
     * 계좌 입금
     */
    @PostMapping("/account/deposit")
    public ApiResponse<Long> deposit(
            @RequestHeader("userKey") String userKey,
            @RequestBody SsafyDemandDepositDto.DepositRequest request) {
        Long currentBalance = ssafyDemandDepositService.deposit(userKey, request.getAccountNo(), request.getTransactionBalance(), request.getTransactionSummary());
        return ApiResponse.success("SSAFY 수시입출금 계좌 입금 성공", currentBalance);
    }
}
