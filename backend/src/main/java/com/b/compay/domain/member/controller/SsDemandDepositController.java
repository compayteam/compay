package com.b.compay.domain.member.controller;

import com.b.compay.domain.member.dto.SsDemandDepositDto;
import com.b.compay.domain.member.service.SsDemandDepositService;
import com.b.compay.global.common.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/ss/deposit")
@RequiredArgsConstructor
public class SsDemandDepositController {

    private final SsDemandDepositService ssDemandDepositService;

    /**
     * 상품 등록
     */
    @PostMapping("/create")
    public ApiResponse<SsDemandDepositDto.Record> createProduct(@RequestBody SsDemandDepositDto.CreateRequest request) {
        return ApiResponse.success("SS 수시입출금 상품 등록 성공", ssDemandDepositService.createDepositProduct(request));
    }

    /**
     * 상품 목록 조회
     */
    @GetMapping("/list")
    public ApiResponse<List<SsDemandDepositDto.Record>> getProductList() {
        return ApiResponse.success("SS 수시입출금 상품 목록 조회 성공", ssDemandDepositService.getDepositProductList());
    }

    /**
     * 계좌 개설
     */
    @PostMapping("/account/create")
    public ApiResponse<SsDemandDepositDto.AccountRecord> createAccount(
            @RequestHeader("userKey") String userKey,
            @RequestBody SsDemandDepositDto.AccountCreateRequest request) {
        return ApiResponse.success("SS 수시입출금 계좌 개설 성공", ssDemandDepositService.createAccount(userKey, request.getAccountTypeUniqueNo()));
    }

    /**
     * 계좌 입금
     */
    @PostMapping("/account/deposit")
    public ApiResponse<Long> deposit(
            @RequestHeader("userKey") String userKey,
            @RequestBody SsDemandDepositDto.DepositRequest request) {
        Long currentBalance = ssDemandDepositService.deposit(userKey, request.getAccountNo(), request.getTransactionBalance(), request.getTransactionSummary());
        return ApiResponse.success("SS 수시입출금 계좌 입금 성공", currentBalance);
    }
}
