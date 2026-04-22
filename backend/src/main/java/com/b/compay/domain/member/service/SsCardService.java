package com.b.compay.domain.member.service;

import com.b.compay.domain.member.dto.SsCardDto;
import com.b.compay.global.infra.ss.SsFinanceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SsCardService {

    private final SsFinanceClient ssFinanceClient;

    /**
     * 카드 상품 등록
     */
    public String createCardProduct(SsCardDto.ProductRequest request) {
        SsCardDto.ProductResponse response = ssFinanceClient.postWithHeader(
                "/edu/creditCard/createCreditCardProduct",
                "createCreditCardProduct",
                request,
                null,
                SsCardDto.ProductResponse.class
        );
        return response.getRec().getCardUniqueNo();
    }

    /**
     * 카드 생성 (발급)
     */
    public SsCardDto.CardRecord createCard(String userKey, String cardUniqueNo, String withdrawalAccountNo) {
        SsCardDto.CreateRequest request = SsCardDto.CreateRequest.builder()
                .cardUniqueNo(cardUniqueNo)
                .withdrawalAccountNo(withdrawalAccountNo)
                .withdrawalDate("1") // 매월 1일 출금 (임의)
                .build();

        SsCardDto.CreateResponse response = ssFinanceClient.postWithHeader(
                "/edu/creditCard/createCreditCard",
                "createCreditCard",
                request,
                userKey,
                SsCardDto.CreateResponse.class
        );
        return response.getRec();
    }

    /**
     * 카드 결제 실행
     */
    public SsCardDto.TransactionRecord payCard(String userKey, String cardNo, String cvc, String merchantId, Long amount) {
        SsCardDto.TransactionRequest request = SsCardDto.TransactionRequest.builder()
                .cardNo(cardNo)
                .cvc(cvc)
                .merchantId(merchantId)
                .paymentBalance(amount)
                .build();

        SsCardDto.TransactionResponse response = ssFinanceClient.postWithHeader(
                "/edu/creditCard/createCreditCardTransaction",
                "createCreditCardTransaction",
                request,
                userKey,
                SsCardDto.TransactionResponse.class
        );
        return response.getRec();
    }

    /**
     * 등록된 모든 카드 목록 조회
     */
    public java.util.List<SsCardDto.CardRecord> getSignUpCardList(String userKey) {
        SsCardDto.ListResponse response = ssFinanceClient.postWithHeader(
                "/edu/creditCard/inquireSignUpCreditCardList",
                "inquireSignUpCreditCardList",
                null,
                userKey,
                SsCardDto.ListResponse.class
        );
        return response.getRecList();
    }
}
