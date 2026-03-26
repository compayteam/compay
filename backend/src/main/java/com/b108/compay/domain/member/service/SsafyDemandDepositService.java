package com.b108.compay.domain.member.service;

import com.b108.compay.domain.member.dto.SsafyDemandDepositDto;
import com.b108.compay.global.infra.ssafy.SsafyFinanceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SsafyDemandDepositService {

    private final SsafyFinanceClient ssafyFinanceClient;

    /**
     * 수시입출금 상품 등록
     */
    public SsafyDemandDepositDto.Record createDepositProduct(SsafyDemandDepositDto.CreateRequest request) {
        SsafyDemandDepositDto.CreateResponse response = ssafyFinanceClient.postWithHeader(
                "/edu/demandDeposit/createDemandDeposit",
                "createDemandDeposit",
                request,
                null, // userKey 제외
                SsafyDemandDepositDto.CreateResponse.class
        );
        return response.getRec();
    }

    /**
     * 수시입출금 상품 목록 조회
     */
    public List<SsafyDemandDepositDto.Record> getDepositProductList() {
        SsafyDemandDepositDto.ListResponse response = ssafyFinanceClient.postWithHeader(
                "/edu/demandDeposit/inquireDemandDepositList",
                "inquireDemandDepositList",
                null,
                null,
                SsafyDemandDepositDto.ListResponse.class
        );
        return response.getRecList();
    }

    /**
     * 계좌 생성
     */
    public SsafyDemandDepositDto.AccountRecord createAccount(String userKey, String accountTypeUniqueNo) {
        SsafyDemandDepositDto.AccountCreateRequest request = SsafyDemandDepositDto.AccountCreateRequest.builder()
                .accountTypeUniqueNo(accountTypeUniqueNo)
                .build();

        SsafyDemandDepositDto.AccountCreateResponse response = ssafyFinanceClient.postWithHeader(
                "/edu/demandDeposit/createDemandDepositAccount",
                "createDemandDepositAccount",
                request,
                userKey,
                SsafyDemandDepositDto.AccountCreateResponse.class
        );
        return response.getRec();
    }

    /**
     * 계좌 입금 및 잔액 반환
     */
    public Long deposit(String userKey, String accountNo, Long amount, String summary) {
        SsafyDemandDepositDto.DepositRequest request = SsafyDemandDepositDto.DepositRequest.builder()
                .accountNo(accountNo)
                .transactionBalance(amount)
                .transactionSummary(summary)
                .build();

        ssafyFinanceClient.postWithHeader(
                "/edu/demandDeposit/updateDemandDepositAccountDeposit",
                "updateDemandDepositAccountDeposit",
                request,
                userKey,
                SsafyDemandDepositDto.DepositResponse.class
        );

        // 입금 후 즉시 잔액 조회하여 반환
        return getBalance(userKey, accountNo);
    }

    /**
     * 계좌 잔액 조회
     */
    public Long getBalance(String userKey, String accountNo) {
        SsafyDemandDepositDto.BalanceRequest request = SsafyDemandDepositDto.BalanceRequest.builder()
                .accountNo(accountNo)
                .build();

        SsafyDemandDepositDto.BalanceResponse response = ssafyFinanceClient.postWithHeader(
                "/edu/demandDeposit/inquireDemandDepositAccountBalance",
                "inquireDemandDepositAccountBalance",
                request,
                userKey,
                SsafyDemandDepositDto.BalanceResponse.class
        );
        return response.getRec().getAccountBalance();
    }
}
