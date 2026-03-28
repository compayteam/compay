package com.b108.compay.domain.payment.service;

import com.b108.compay.domain.payment.dto.RuleResult;
import com.b108.compay.domain.payment.entity.SpendingLimit;
import com.b108.compay.domain.payment.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.List;

/**
 * 결제 룰 엔진 (rule_listup.md 기반)
 *
 * - RULE_01: 단건 고액 결제 → REQUIRES_ADDITIONAL_AUTH
 * - RULE_02: 심야 시간 결제 → REQUIRES_ADDITIONAL_AUTH
 * - RULE_03: 짧은 시간 연속 결제 → REQUIRES_ADDITIONAL_AUTH
 * - RULE_04: 동일 금액 반복 결제 → REQUIRES_ADDITIONAL_AUTH
 * - RULE_05: 차단 업종 결제 → BLOCK
 * - RULE_06: 비정상 위치 이동 → REQUIRES_ADDITIONAL_AUTH
 * - RULE_07: 미등록 단말 결제 → REQUIRES_ADDITIONAL_AUTH
 * - RULE_08: 일 한도 초과 결제 → BLOCK
 *
 * 판단 시 가장 강한 결과(BLOCK > REQUIRES_ADDITIONAL_AUTH > PASS)를 반환한다.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class PaymentRuleEngine {

    private final TransactionRepository transactionRepository;

    // ─── 임계값 상수 (추후 DB/Config 로 외부화 가능) ─────────────────────────
    private static final long HIGH_AMOUNT_THRESHOLD = 1_000_000L; // RULE_01: 100만원
    private static final int LATE_NIGHT_START = 0; // RULE_02: 00시
    private static final int LATE_NIGHT_END = 5; // RULE_02: 05시
    private static final int RAPID_COUNT_THRESHOLD = 3; // RULE_03: 1분 내 3건
    private static final int SAME_AMOUNT_THRESHOLD = 3; // RULE_04: 10분 내 동일금액 3건
    private static final double LOCATION_KM_THRESHOLD = 30.0; // RULE_06: 30km
    private static final int LOCATION_MIN_THRESHOLD = 10; // RULE_06: 10분

    // RULE_05: 차단 업종 MCC 코드 목록 (추후 DB 테이블로 관리 권장)
    @Value("${rule.blocked-mcc-codes:39153,39154,39155,39156,39157,39158,39159,39160,39161,39162,39163,4}")
    private List<Long> blockedMccCodes;

    // RULE_07: 허용된 단말 ID 목록 (추후 DB 테이블로 관리 권장)
    @Value("${rule.allowed-terminal-ids:}")
    private List<String> allowedTerminalIds;

    // ─────────────────────────────────────────────────────────────────────────

    /**
     * POS 결제 요청 시점 룰 검사 (requestPaymentByPos 에서 호출)
     *
     * @param amount         결제 금액
     * @param mccCode        업종 MCC 코드
     * @param terminalId     POS 단말 ID (없으면 null)
     * @param prevLat        직전 승인 위치 위도 (없으면 null)
     * @param prevLon        직전 승인 위치 경도 (없으면 null)
     * @param prevApprovedAt 직전 승인 시각 (없으면 null)
     * @param curLat         현재 결제 위치 위도 (없으면 null)
     * @param curLon         현재 결제 위치 경도 (없으면 null)
     */
    public RuleResult evaluateAtRequest(
            Long amount,
            Long mccId,
            String terminalId,
            BigDecimal prevLat, BigDecimal prevLon, LocalDateTime prevApprovedAt,
            BigDecimal curLat, BigDecimal curLon) {
        RuleResult result = RuleResult.PASS;

        // RULE_01: 단건 고액 결제
        if (isHighAmount(amount)) {
            log.info("[RULE_01] 고액 결제 감지 amount={}", amount);
            result = stronger(result, RuleResult.REQUIRES_ADDITIONAL_AUTH);
        }

        // RULE_05: 차단 업종 결제
        if (isBlockedMcc(mccId)) {
            log.warn("[RULE_05] 차단 업종 결제 감지 mccId={}", mccId);
            result = stronger(result, RuleResult.BLOCK);
        }

        // RULE_06: 비정상 위치 이동
        if (isAbnormalLocation(prevLat, prevLon, prevApprovedAt, curLat, curLon)) {
            log.warn("[RULE_06] 비정상 위치 이동 감지");
            result = stronger(result, RuleResult.REQUIRES_ADDITIONAL_AUTH);
        }

        // RULE_07: 미등록 단말 결제
        if (isUnregisteredTerminal(terminalId)) {
            log.warn("[RULE_07] 미등록 단말 감지 terminalId={}", terminalId);
            result = stronger(result, RuleResult.REQUIRES_ADDITIONAL_AUTH);
        }

        return result;
    }

    /**
     * 결제 승인 시점 룰 검사 (approvePayment 에서 호출)
     *
     * @param employeeId 직원 ID
     * @param cardId     카드 ID
     * @param amount     결제 금액
     * @param limit      SpendingLimit 엔티티 (일일 한도 확인용)
     */
    public RuleResult evaluateAtApprove(
            Long employeeId,
            Long cardId,
            Long amount,
            SpendingLimit limit) {
        RuleResult result = RuleResult.PASS;

        // RULE_02: 심야 시간 결제
        if (isLateNight()) {
            log.info("[RULE_02] 심야 시간 결제 감지");
            result = stronger(result, RuleResult.REQUIRES_ADDITIONAL_AUTH);
        }

        // RULE_03: 짧은 시간 내 연속 결제 (1분 내 3건 이상)
        if (isRapidRepeat(employeeId, cardId)) {
            log.warn("[RULE_03] 짧은 시간 연속 결제 감지 employeeId={}", employeeId);
            result = stronger(result, RuleResult.REQUIRES_ADDITIONAL_AUTH);
        }

        // RULE_04: 동일 금액 반복 결제 (10분 내 동일금액 3건 이상)
        if (isSameAmountRepeat(employeeId, cardId, amount)) {
            log.warn("[RULE_04] 동일 금액 반복 결제 감지 employeeId={}, amount={}", employeeId, amount);
            result = stronger(result, RuleResult.REQUIRES_ADDITIONAL_AUTH);
        }

        // RULE_08: 한도 초과 결제 (일일/월간)
        if (isOverLimit(limit, amount)) {
            log.warn("[RULE_08] 한도 초과 결제 감지 employeeId={}", employeeId);
            result = stronger(result, RuleResult.BLOCK);
        }

        return result;
    }

    // ─── 개별 룰 메서드 ───────────────────────────────────────────────────────

    /** RULE_01: 단건 고액 결제 */
    private boolean isHighAmount(Long amount) {
        return amount != null && amount >= HIGH_AMOUNT_THRESHOLD;
    }

    /** RULE_02: 심야 시간 결제 (00:00 ~ 04:59) */
    private boolean isLateNight() {
        int hour = ZonedDateTime.now(ZoneId.of("Asia/Seoul")).getHour();
        return hour >= LATE_NIGHT_START && hour < LATE_NIGHT_END;
    }

    /** RULE_03: 1분 내 동일 employee/card 기준 3건 이상 */
    private boolean isRapidRepeat(Long employeeId, Long cardId) {
        LocalDateTime since = ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime().minusMinutes(1);
        long count = transactionRepository.countRecentByEmployeeAndCard(employeeId, cardId, since);
        return count >= RAPID_COUNT_THRESHOLD;
    }

    /** RULE_04: 10분 내 동일 amount 3건 이상 */
    private boolean isSameAmountRepeat(Long employeeId, Long cardId, Long amount) {
        LocalDateTime since = ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime().minusMinutes(10);
        long count = transactionRepository.countRecentSameAmountByEmployeeAndCard(employeeId, cardId, amount, since);
        return count >= SAME_AMOUNT_THRESHOLD;
    }

    /** RULE_05: 차단 업종 MCC 코드 */
    private boolean isBlockedMcc(Long mccId) {
        if (mccId == null || blockedMccCodes == null || blockedMccCodes.isEmpty()) {
            return false;
        }
        return blockedMccCodes.contains(mccId);
    }

    /**
     * RULE_06: 비정상 위치 이동
     * 직전 승인 위치와 현재 위치 거리 > 30km && 시간 차 < 10분
     */
    private boolean isAbnormalLocation(
            BigDecimal prevLat, BigDecimal prevLon, LocalDateTime prevApprovedAt,
            BigDecimal curLat, BigDecimal curLon) {
        if (prevLat == null || prevLon == null || prevApprovedAt == null
                || curLat == null || curLon == null) {
            return false;
        }
        long minutesBetween = java.time.Duration.between(prevApprovedAt, ZonedDateTime.now(ZoneId.of("Asia/Seoul")).toLocalDateTime()).toMinutes();
        if (minutesBetween >= LOCATION_MIN_THRESHOLD) {
            return false; // 10분 이상 차이면 정상
        }
        double distanceKm = haversineKm(
                prevLat.doubleValue(), prevLon.doubleValue(),
                curLat.doubleValue(), curLon.doubleValue());
        return distanceKm > LOCATION_KM_THRESHOLD;
    }

    /** RULE_07: 미등록 단말 결제 */
    private boolean isUnregisteredTerminal(String terminalId) {
        if (terminalId == null)
            return false;
        if (allowedTerminalIds == null || allowedTerminalIds.isEmpty())
            return false;
        return !allowedTerminalIds.contains(terminalId);
    }

    /** RULE_08: 한도 초과 (일일 또는 월간) */
    private boolean isOverLimit(SpendingLimit limit, Long amount) {
        if (limit == null || amount == null)
            return false;
        
        // 정교한 체크를 위해 lazy reset 수행
        limit.checkAndReset();

        boolean overDaily = limit.getDailyUsed() + amount > limit.getDailyLimit();
        boolean overMonthly = limit.getMonthlyUsed() + amount > limit.getMonthlyLimit();

        return overDaily || overMonthly;
    }

    // ─── 유틸 메서드 ─────────────────────────────────────────────────────────

    /**
     * 두 결과 중 더 강한(위험한) 것을 반환
     * BLOCK > REQUIRES_ADDITIONAL_AUTH > PASS
     */
    private RuleResult stronger(RuleResult a, RuleResult b) {
        if (a == RuleResult.BLOCK || b == RuleResult.BLOCK)
            return RuleResult.BLOCK;
        if (a == RuleResult.REQUIRES_ADDITIONAL_AUTH || b == RuleResult.REQUIRES_ADDITIONAL_AUTH) {
            return RuleResult.REQUIRES_ADDITIONAL_AUTH;
        }
        return RuleResult.PASS;
    }

    /**
     * Haversine 공식으로 두 좌표 간 거리(km) 계산
     */
    private double haversineKm(double lat1, double lon1, double lat2, double lon2) {
        final double R = 6371.0; // 지구 반지름 (km)
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat / 2) * Math.sin(dLat / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                        * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }
}
