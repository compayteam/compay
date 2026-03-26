package com.b108.compay.domain.member.service;

import com.b108.compay.domain.card.entity.Card;
import com.b108.compay.domain.card.repository.CardRepository;
import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.member.dto.SsafyCardDto;
import com.b108.compay.domain.member.dto.SsafyDemandDepositDto;
import com.b108.compay.domain.member.dto.SsafyMemberDto;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class SsafyInitializationService {

    private final EmployeeRepository employeeRepository;
    private final CardRepository cardRepository;
    private final SsafyMemberService ssafyMemberService;
    private final SsafyDemandDepositService ssafyDemandDepositService;
    private final SsafyCardService ssafyCardService;

    private static final String DEFAULT_DEPOSIT_PRODUCT_NAME = "싸피 대금융 수시입출금";
    private static final String DEFAULT_CARD_PRODUCT_NAME = "싸피 대금융 카드";
    private static final Long INITIAL_DEPOSIT_AMOUNT = 1000000L;

    /**
     * 전체 자동화 워크플로우 실행
     */
    @Transactional
    public void initializeAll() {
        // 1. 수시입출금 상품 초기화 (없으면 생성)
        String depositProductUniqueNo = getOrCreateDepositProduct();
        log.info("Deposit Product Initialized: {}", depositProductUniqueNo);

        // 2. 카드 상품 초기화 (생성)
        String cardProductUniqueNo = createCardProduct();
        log.info("Card Product Initialized: {}", cardProductUniqueNo);

        // 3. 모든 사원 온보딩
        List<Employee> employees = employeeRepository.findAll();
        for (Employee employee : employees) {
            try {
                processEmployeeOnboarding(employee, depositProductUniqueNo, cardProductUniqueNo);
                log.info("Successfully onboarded employee: {}", employee.getLoginId());
            } catch (Exception e) {
                log.error("Failed to onboard employee: {}. Error: {}", employee.getLoginId(), e.getMessage());
            }
        }
    }

    private String getOrCreateDepositProduct() {
        // 기존 상품 목록 조회
        List<SsafyDemandDepositDto.Record> products = ssafyDemandDepositService.getDepositProductList();
        for (SsafyDemandDepositDto.Record p : products) {
            if (DEFAULT_DEPOSIT_PRODUCT_NAME.equals(p.getAccountName())) {
                return p.getAccountTypeUniqueNo();
            }
        }

        // 없으면 생성
        SsafyDemandDepositDto.CreateRequest request = SsafyDemandDepositDto.CreateRequest.builder()
                .bankCode("001") // 한국은행
                .accountName(DEFAULT_DEPOSIT_PRODUCT_NAME)
                .accountDescription("싸피 교육생을 위한 자동 생성 상품")
                .build();
        return ssafyDemandDepositService.createDepositProduct(request).getAccountTypeUniqueNo();
    }

    private String createCardProduct() {
        SsafyCardDto.ProductRequest request = SsafyCardDto.ProductRequest.builder()
                .cardIssuerCode("1001") // KB국민카드
                .cardName(DEFAULT_CARD_PRODUCT_NAME)
                .baselinePerformance(0L)
                .maxBenefitLimit(100000L)
                .cardDescription("싸피 대금융 자동화 테스트 카드")
                .cardBenefits(List.of(
                        SsafyCardDto.Benefit.builder().categoryId("CG-9ca85f66311a23d").discountRate(10.0).build()
                ))
                .build();
        return ssafyCardService.createCardProduct(request);
    }

    private void processEmployeeOnboarding(Employee employee, String depositProductUniqueNo, String cardProductUniqueNo) {
        // 1. 회원 가입 (이미 가입된 경우 무시)
        try {
            ssafyMemberService.registerMember(employee.getLoginId());
        } catch (CustomException e) {
            if (e.getErrorCode() != ErrorCode.ALREADY_EXISTS_EMAIL) throw e;
        }

        // 2. userKey 조회
        SsafyMemberDto.Response member = ssafyMemberService.searchMember(employee.getEmail());
        String userKey = member.getUserKey();

        // 3. 계좌 개설
        SsafyDemandDepositDto.AccountRecord account = ssafyDemandDepositService.createAccount(userKey, depositProductUniqueNo);
        String accountNo = account.getAccountNo();

        // 4. 입금 (100만원)
        ssafyDemandDepositService.deposit(userKey, accountNo, INITIAL_DEPOSIT_AMOUNT, "초기 자금 지원");

        // 5. 카드 발급
        SsafyCardDto.CardRecord cardRecord = ssafyCardService.createCard(userKey, cardProductUniqueNo, accountNo);

        // 6. 로컬 DB 저장
        Card card = Card.builder()
                .employeeId(employee.getEmployeeId())
                .departmentId(employee.getDepartmentId())
                .cardName(cardRecord.getCardName())
                .cardNumberEnc(cardRecord.getCardNo()) // 암호화된 값으로 취급 (예제에서는 평문을 넣지만 실제로는 암호화 로직 필요)
                .expiryDateEnc(cardRecord.getCardExpiryDate())
                .cvcEnc(cardRecord.getCvc())
                .cardNumber(cardRecord.getCardNo()) // 추가된 cardNumber 필드
                .isAutoPaymentConsented(true)
                .autoPaymentConsentedAt(LocalDateTime.now())
                .build();
        cardRepository.save(card);
    }
}
