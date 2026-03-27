package com.b108.compay.global.external.fds;

import com.b108.compay.domain.payment.dto.FdsCheckRequestDto;
import com.b108.compay.domain.payment.dto.FdsCheckResponseDto;
import com.b108.compay.domain.payment.dto.RuleResult;
import com.b108.compay.domain.payment.entity.Merchant;
import com.b108.compay.domain.payment.repository.LastLocationProjection;
import com.b108.compay.domain.payment.repository.MerchantRepository;
import com.b108.compay.domain.payment.repository.TransactionRepository;
import com.b108.compay.domain.payment.service.PaymentRuleEngine;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Optional;

@Slf4j
@Component
@RequiredArgsConstructor
public class AiFdsClient {

    private final PaymentRuleEngine paymentRuleEngine;
    private final TransactionRepository transactionRepository;
    private final MerchantRepository merchantRepository;

    public FdsCheckResponseDto checkRule(FdsCheckRequestDto requestDto) {
        FdsCheckRequestDto.Body body = requestDto.getBody();
        if (body == null) return null;

        log.info("Performing internal rule-based FDS check for employee: {}", body.getEmployeeId());

        try {
            // 1. 직전 승인 위치 조회
            Optional<LastLocationProjection> lastLocationOpt = transactionRepository.findLastLocationByEmployeeId(body.getEmployeeId());
            BigDecimal prevLat = lastLocationOpt.map(LastLocationProjection::getLatitude).orElse(null);
            BigDecimal prevLon = lastLocationOpt.map(LastLocationProjection::getLongitude).orElse(null);
            LocalDateTime prevApprovedAt = lastLocationOpt.map(LastLocationProjection::getApprovedAt).orElse(null);

            // 2. 현재 가맹점 정보 및 MCC 코드 조회
            Merchant merchant = merchantRepository.findById(body.getMerchantId()).orElse(null);
            BigDecimal curLat = (merchant != null) ? merchant.getLatitude() : null;
            BigDecimal curLon = (merchant != null) ? merchant.getLongitude() : null;
            
            // DB의 merchant_id를 FDS용 업종 ID(MCC)로 사용
            Long mccId = (merchant != null) ? merchant.getId() : null;
            
            // 3. 룰 엔진 평가
            RuleResult ruleResult = paymentRuleEngine.evaluateAtRequest(
                    body.getAmount(),
                    mccId,
                    body.getTerminalId(),
                    prevLat, prevLon, prevApprovedAt,
                    curLat, curLon
            );

            // 4. 응답 DTO 매핑
            return mapToResponse(ruleResult);

        } catch (Exception e) {
            log.error("Internal FDS check failed: {}", e.getMessage(), e);
            return FdsCheckResponseDto.builder()
                    .message("Internal FDS check error")
                    .data(FdsCheckResponseDto.Data.builder()
                            .result("PASS") // 에러 발생 시 결제 허용 (Fail-open)
                            .action("ALLOW")
                            .build())
                    .build();
        }
    }

    private FdsCheckResponseDto mapToResponse(RuleResult ruleResult) {
        String result = "PASS";
        String action = "ALLOW";

        if (ruleResult == RuleResult.BLOCK) {
            result = "BLOCK";
            action = "BLOCK";
        } else if (ruleResult == RuleResult.REQUIRES_ADDITIONAL_AUTH) {
            result = "REQUIRES_ADDITIONAL_AUTH";
            action = "REQUIRES_ADDITIONAL_AUTH";
        }

        return FdsCheckResponseDto.builder()
                .message("FDS check completed")
                .data(FdsCheckResponseDto.Data.builder()
                        .result(result)
                        .action(action)
                        .build())
                .build();
    }
}
