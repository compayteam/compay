package com.b108.compay.domain.member.service;

import com.b108.compay.domain.member.dto.SsafyCardDto;
import com.b108.compay.global.infra.ssafy.SsafyFinanceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SsafyCardService {

    private final SsafyFinanceClient ssafyFinanceClient;

    /**
     * 카드 상품 등록
     */
    public String createCardProduct(SsafyCardDto.ProductRequest request) {
        SsafyCardDto.ProductResponse response = ssafyFinanceClient.postWithHeader(
                "/edu/creditCard/createCreditCardProduct",
                "createCreditCardProduct",
                request,
                null,
                SsafyCardDto.ProductResponse.class
        );
        return response.getRec().getCardUniqueNo();
    }

    /**
     * 카드 생성 (발급)
     */
    public SsafyCardDto.CardRecord createCard(String userKey, String cardUniqueNo, String withdrawalAccountNo) {
        SsafyCardDto.CreateRequest request = SsafyCardDto.CreateRequest.builder()
                .cardUniqueNo(cardUniqueNo)
                .withdrawalAccountNo(withdrawalAccountNo)
                .withdrawalDate("1") // 매월 1일 출금 (임의)
                .build();

        SsafyCardDto.CreateResponse response = ssafyFinanceClient.postWithHeader(
                "/edu/creditCard/createCreditCard",
                "createCreditCard",
                request,
                userKey,
                SsafyCardDto.CreateResponse.class
        );
        return response.getRec();
    }

    /**
     * 카드 결제 실행
     */
    public SsafyCardDto.TransactionRecord payCard(String userKey, String cardNo, String cvc, String merchantName, Long amount) {
        SsafyCardDto.TransactionRequest request = SsafyCardDto.TransactionRequest.builder()
                .cardNo(cardNo)
                .cvc(cvc)
                .merchantName(merchantName)
                .paymentAmount(amount)
                .build();

        SsafyCardDto.TransactionResponse response = ssafyFinanceClient.postWithHeader(
                "/edu/creditCard/createCreditCardTransaction",
                "createCreditCardTransaction",
                request,
                userKey,
                SsafyCardDto.TransactionResponse.class
        );
        return response.getRec();
    }
}
