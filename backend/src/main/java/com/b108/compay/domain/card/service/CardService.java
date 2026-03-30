package com.b108.compay.domain.card.service;

import com.b108.compay.domain.card.dto.CardListResponseDto;
import com.b108.compay.domain.card.dto.CardRegisterRequestDto;
import com.b108.compay.domain.card.dto.CardRegisterResponseDto;
import com.b108.compay.domain.card.entity.Card;
import com.b108.compay.domain.card.entity.CardStatus;
import com.b108.compay.domain.card.repository.CardRepository;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.member.dto.SsafyCardDto;
import com.b108.compay.domain.member.service.SsafyCardService;
import com.b108.compay.domain.member.service.SsafyMemberService;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CardService {

    private final CardRepository cardRepository;
    private final EmployeeRepository employeeRepository;
    private final SsafyMemberService ssafyMemberService;
    private final SsafyCardService ssafyCardService;

    /**
     * 개인 카드 등록
     */
    @Transactional
    public CardRegisterResponseDto registerPersonalCard(Long employeeId, CardRegisterRequestDto request) {
        // 1. 직원 존재 확인
        if (!employeeRepository.existsById(employeeId)) {
            throw new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND);
        }

        // 개인카드 사용 동의 여부 확인
        if (!Boolean.TRUE.equals(request.getIsAutoPaymentConsented())) {
            throw new CustomException(ErrorCode.CONSENT_REQUIRED);
        }

        // 2. 카드 정보 형식 검증 (Bean Validation에서 처리되지만 추가 검증이 필요한 경우 여기서 처리)
        validateCardInfo(request);

        // 3. SSAFY API를 통한 카드 존재 여부 검증 및 카드명 가져오기
        String ssafyCardName = verifyCardWithSsafy(employeeId, request.getCardNumber());

        // 4. 기존 활성 카드 해지 (사원당 1개의 활성 개인 카드만 허용)
        cardRepository.findByEmployeeIdAndDepartmentIdIsNullAndStatus(employeeId, CardStatus.ACTIVE)
                .ifPresent(Card::terminate);

        // 4. 카드 엔티티 생성 및 저장 (개인 카드는 departmentId = null)
        String finalCardName = (ssafyCardName != null && !ssafyCardName.isBlank()) ? ssafyCardName : request.getCardName();
        if (finalCardName == null || finalCardName.isBlank()) {
            finalCardName = "개인 카드";
        }
        
        // 명시적인 수동 빌더 사용 (Lombok 제거됨)
        Card card = Card.builder()
                .employeeId(employeeId)
                .cardName(finalCardName)
                .cardNumberEnc(request.getCardNumber())
                .cardNumber(request.getCardNumber())
                .expiryDateEnc(request.getExpiryDate())
                .cvcEnc(request.getCvc())
                .isAutoPaymentConsented(true)
                .autoPaymentConsentedAt(LocalDateTime.now())
                .build();

        Card savedCard = cardRepository.save(card);
        
        // 4. 응답 반환
        return CardRegisterResponseDto.builder()
                .cardId(savedCard.getId())
                .maskedCardNumber(maskCardNumber(request.getCardNumber()))
                .isActive(true)
                .createdAt(savedCard.getCreatedAt())
                .build();
    }

    /**
     * 개인 카드 목록 조회
     */
    @Transactional(readOnly = true)
    public CardListResponseDto getPersonalCards(Long employeeId) {
        // 1. 직원 존재 확인
        employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        // 2. 해당 직원의 개인 카드 목록 조회 (department_id가 NULL인 카드 = 개인 카드)
        List<Card> cards = cardRepository.findByEmployeeIdAndDepartmentIdIsNull(employeeId);

        // 3. DTO 변환
        List<CardListResponseDto.CardInfoDto> cardInfoList = cards.stream()
                .map(card -> CardListResponseDto.CardInfoDto.builder()
                        .cardId(card.getId())
                        .cardName(card.getCardName())
                        .maskedCardNumber(maskCardNumber(card.getCardNumberEnc()))
                        .isActive(card.getStatus() == CardStatus.ACTIVE)
                        .createdAt(card.getCreatedAt())
                        .build())
                .toList();

        return CardListResponseDto.builder()
                .cards(cardInfoList)
                .totalCount(cardInfoList.size())
                .build();
    }

    /**
     * 카드 정보 추가 검증
     */
    private void validateCardInfo(CardRegisterRequestDto request) {
        // Bean Validation(@Pattern)에서 기본 형식은 검증됨
        // 추가 비즈니스 검증이 필요한 경우 여기에 작성
        if (request.getCardNumber() == null || request.getExpiryDate() == null || request.getCvc() == null) {
            throw new CustomException(ErrorCode.INVALID_CARD_INFO);
        }
    }

    /**
     * 카드번호 마스킹 처리
     * 예: "1234-5678-9012-3456" → "1234-****-****-3456"
     */
    private String maskCardNumber(String cardNumber) {
        if (cardNumber == null) {
            return cardNumber;
        }
        if (cardNumber.length() == 16) {
            return cardNumber.substring(0, 4) + "-****-****-" + cardNumber.substring(12, 16);
        }
        if (cardNumber.length() >= 19) {
            return cardNumber.substring(0, 4) + "-****-****-" + cardNumber.substring(15);
        }
        return cardNumber;
    }

    /**
     * SSAFY API를 통해 해당 사원의 카드가 등록되어 있는지 검증하고 카드명을 반환
     */
    private String verifyCardWithSsafy(Long employeeId, String cardNumber) {
        var employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        // 1. SSAFY UserKey 조회
        String userKey = ssafyMemberService.searchMember(employee.getEmail()).getUserKey();

        // 2. SSAFY에 등록된 카드 목록 조회
        List<SsafyCardDto.CardRecord> ssafyCards = ssafyCardService.getSignUpCardList(userKey);

        // 3. 입력받은 카드 번호가 목록에 있는지 확인 및 카드명 반환
        return ssafyCards.stream()
                .filter(c -> c.getCardNo().equals(cardNumber))
                .map(SsafyCardDto.CardRecord::getCardName)
                .findFirst()
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CARD_INFO));
    }
}
