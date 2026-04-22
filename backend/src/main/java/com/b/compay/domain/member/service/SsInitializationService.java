package com.b.compay.domain.member.service;

import com.b.compay.domain.card.entity.Card;
import com.b.compay.domain.card.repository.CardRepository;
import com.b.compay.domain.employee.entity.Employee;
import com.b.compay.domain.employee.repository.EmployeeRepository;
import com.b.compay.domain.member.dto.SsCardDto;
import com.b.compay.domain.member.dto.SsDemandDepositDto;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
public class SsInitializationService {

    private final EmployeeRepository employeeRepository;
    private final CardRepository cardRepository;
    private final SsMemberService ssMemberService;
    private final SsDemandDepositService ssDemandDepositService;
    private final SsCardService ssCardService;

    private static final String DEFAULT_DEPOSIT_PRODUCT_NAME = "싸피 대금융 수시입출금";
    private static final String DEFAULT_CARD_PRODUCT_NAME = "싸피 대금융 카드";
    private static final Long INITIAL_DEPOSIT_AMOUNT = 1000000L;
    private static final String ADMIN_EMAIL = "compay@compay.com";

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

        // 3. 모든 사원 정보 조회
        List<Employee> employees = employeeRepository.findAll();

        // 4. 부서별 법인카드 초기화 (부서당 1개)
        employees.stream()
                .map(Employee::getDepartmentId)
                .distinct()
                .forEach(deptId -> {
                    try {
                        registerCorporateCard(deptId, depositProductUniqueNo, cardProductUniqueNo);
                        log.info("Successfully initialized corporate card for department: {}", deptId);
                    } catch (Exception e) {
                        log.error("Failed to initialize corporate card for dept: {}. Error: {}", deptId, e.getMessage());
                    }
                });

        // 5. 사원별 개인카드 초기화 (사원당 1개)
        for (Employee employee : employees) {
            try {
                registerPersonalCard(employee, depositProductUniqueNo, cardProductUniqueNo);
                log.info("Successfully onboarded personal card for employee: {}", employee.getLoginId());
            } catch (Exception e) {
                log.error("Failed to onboard personail card for employee: {}. Error: {}", employee.getLoginId(), e.getMessage());
            }
        }
    }

    private void registerCorporateCard(Long departmentId, String depositProductUniqueNo, String cardProductUniqueNo) {
        // 이미 해당 부서의 법인카드가 있는지 확인
        if (cardRepository.findFirstByDepartmentIdAndEmployeeIdIsNull(departmentId).isPresent()) {
            return;
        }

        // 1. 어드민 계정 userKey 조회 (없으면 생성)
        String userKey = getOrCreateUserKey(ADMIN_EMAIL);

        // 2. 계좌 개설 및 입금
        String accountNo = createAccountAndDeposit(userKey, depositProductUniqueNo);

        // 3. 카드 발급
        SsCardDto.CardRecord cardRecord = ssCardService.createCard(userKey, cardProductUniqueNo, accountNo);

        // 4. 로컬 DB 저장 (employee_id = null)
        Card card = Card.builder()
                .departmentId(departmentId)
                .employeeId(null)
                .cardName("[법인] " + cardRecord.getCardName())
                .cardNumberEnc(cardRecord.getCardNo())
                .expiryDateEnc(cardRecord.getCardExpiryDate())
                .cvcEnc(cardRecord.getCvc())
                .cardNumber(cardRecord.getCardNo())
                .isAutoPaymentConsented(true)
                .autoPaymentConsentedAt(ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime())
                .build();
        cardRepository.save(card);
    }

    private void registerPersonalCard(Employee employee, String depositProductUniqueNo, String cardProductUniqueNo) {
        // 이미 해당 사원의 개인카드가 있는지 확인
        if (!cardRepository.findByEmployeeIdAndDepartmentIdIsNull(employee.getEmployeeId()).isEmpty()) {
            return;
        }

        // 1. 사원 계정 userKey 조회 (없으면 생성)
        String userKey = getOrCreateUserKey(employee.getEmail());

        // 2. 계좌 개설 및 입금
        String accountNo = createAccountAndDeposit(userKey, depositProductUniqueNo);

        // 3. 카드 발급
        SsCardDto.CardRecord cardRecord = ssCardService.createCard(userKey, cardProductUniqueNo, accountNo);

        // 4. 로컬 DB 저장 (department_id = null)
        Card card = Card.builder()
                .departmentId(null)
                .employeeId(employee.getEmployeeId())
                .cardName("[개인] " + cardRecord.getCardName())
                .cardNumberEnc(cardRecord.getCardNo())
                .expiryDateEnc(cardRecord.getCardExpiryDate())
                .cvcEnc(cardRecord.getCvc())
                .cardNumber(cardRecord.getCardNo())
                .isAutoPaymentConsented(true)
                .autoPaymentConsentedAt(ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime())
                .build();
        cardRepository.save(card);
    }

    private String getOrCreateUserKey(String email) {
        try {
            return ssMemberService.searchMember(email).getUserKey();
        } catch (Exception e) {
            // 회원 정보가 없으면 신규 등록
            ssMemberService.registerMemberByEmail(email);
            return ssMemberService.searchMember(email).getUserKey();
        }
    }

    private String createAccountAndDeposit(String userKey, String depositProductUniqueNo) {
        // 1. 계좌 개설
        SsDemandDepositDto.AccountRecord account = ssDemandDepositService.createAccount(userKey, depositProductUniqueNo);
        String accountNo = account.getAccountNo();

        // 2. 초기 입금 (100만원)
        ssDemandDepositService.deposit(userKey, accountNo, INITIAL_DEPOSIT_AMOUNT, "초기 자금 지원");

        return accountNo;
    }

    private String getOrCreateDepositProduct() {
        // 기존 상품 목록 조회
        List<SsDemandDepositDto.Record> products = ssDemandDepositService.getDepositProductList();
        for (SsDemandDepositDto.Record p : products) {
            if (DEFAULT_DEPOSIT_PRODUCT_NAME.equals(p.getAccountName())) {
                return p.getAccountTypeUniqueNo();
            }
        }

        // 없으면 생성
        SsDemandDepositDto.CreateRequest request = SsDemandDepositDto.CreateRequest.builder()
                .bankCode("001") // 한국은행
                .accountName(DEFAULT_DEPOSIT_PRODUCT_NAME)
                .accountDescription("싸피 교육생을 위한 자동 생성 상품")
                .build();
        return ssDemandDepositService.createDepositProduct(request).getAccountTypeUniqueNo();
    }

    private String createCardProduct() {
        SsCardDto.ProductRequest request = SsCardDto.ProductRequest.builder()
                .cardIssuerCode("1001") // KB국민카드
                .cardName(DEFAULT_CARD_PRODUCT_NAME)
                .baselinePerformance(0L)
                .maxBenefitLimit(100000L)
                .cardDescription("싸피 대금융 자동화 테스트 카드")
                .cardBenefits(List.of(
                        SsCardDto.Benefit.builder().categoryId("CG-9ca85f66311a23d").discountRate(10.0).build()
                ))
                .build();
        return ssCardService.createCardProduct(request);
    }
}
