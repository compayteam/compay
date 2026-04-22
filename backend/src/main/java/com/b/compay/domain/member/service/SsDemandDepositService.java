package com.b.compay.domain.member.service;

import com.b.compay.domain.member.dto.SsDemandDepositDto;
import com.b.compay.global.infra.ss.SsFinanceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SsDemandDepositService {

    private final SsFinanceClient ssFinanceClient;

    /**
     * 수시입출금 상품 등록
     */
    public SsDemandDepositDto.Record createDepositProduct(SsDemandDepositDto.CreateRequest request) {
        SsDemandDepositDto.CreateResponse response = ssFinanceClient.postWithHeader(
                "/edu/demandDeposit/createDemandDeposit",
                "createDemandDeposit",
                request,
                null, // userKey 제외
                SsDemandDepositDto.CreateResponse.class
        );
        return response.getRec();
    }

    /**
     * 수시입출금 상품 목록 조회
     */
    public List<SsDemandDepositDto.Record> getDepositProductList() {
        SsDemandDepositDto.ListResponse response = ssFinanceClient.postWithHeader(
                "/edu/demandDeposit/inquireDemandDepositList",
                "inquireDemandDepositList",
                null,
                null,
                SsDemandDepositDto.ListResponse.class
        );
        return response.getRecList();
    }

    /**
     * 계좌 생성
     */
    public SsDemandDepositDto.AccountRecord createAccount(String userKey, String accountTypeUniqueNo) {
        SsDemandDepositDto.AccountCreateRequest request = SsDemandDepositDto.AccountCreateRequest.builder()
                .accountTypeUniqueNo(accountTypeUniqueNo)
                .build();

        SsDemandDepositDto.AccountCreateResponse response = ssFinanceClient.postWithHeader(
                "/edu/demandDeposit/createDemandDepositAccount",
                "createDemandDepositAccount",
                request,
                userKey,
                SsDemandDepositDto.AccountCreateResponse.class
        );
        return response.getRec();
    }

    /**
     * 계좌 입금 및 잔액 반환
     */
    public Long deposit(String userKey, String accountNo, Long amount, String summary) {
        SsDemandDepositDto.DepositRequest request = SsDemandDepositDto.DepositRequest.builder()
                .accountNo(accountNo)
                .transactionBalance(amount)
                .transactionSummary(summary)
                .build();

        ssFinanceClient.postWithHeader(
                "/edu/demandDeposit/updateDemandDepositAccountDeposit",
                "updateDemandDepositAccountDeposit",
                request,
                userKey,
                SsDemandDepositDto.DepositResponse.class
        );

        // 입금 후 즉시 잔액 조회하여 반환
        return getBalance(userKey, accountNo);
    }

    /**
     * 계좌 잔액 조회
     */
    public Long getBalance(String userKey, String accountNo) {
        SsDemandDepositDto.BalanceRequest request = SsDemandDepositDto.BalanceRequest.builder()
                .accountNo(accountNo)
                .build();

        SsDemandDepositDto.BalanceResponse response = ssFinanceClient.postWithHeader(
                "/edu/demandDeposit/inquireDemandDepositAccountBalance",
                "inquireDemandDepositAccountBalance",
                request,
                userKey,
                SsDemandDepositDto.BalanceResponse.class
        );
        return response.getRec().getAccountBalance();
    }
}
