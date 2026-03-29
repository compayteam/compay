package com.b108.compay.domain.payment.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZonedDateTime;
import java.util.Objects;

@Entity
@Table(name = "spending_limit")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class SpendingLimit {

    @EmbeddedId
    private SpendingLimitId id;

    @Column(name = "daily_limit", nullable = false)
    private Long dailyLimit = 0L;

    @Column(name = "monthly_limit", nullable = false)
    private Long monthlyLimit = 0L;

    @Column(name = "daily_used", nullable = false)
    private Long dailyUsed = 0L;

    @Column(name = "monthly_used", nullable = false)
    private Long monthlyUsed = 0L;

    @Column(name = "last_daily_reset_at")
    private LocalDateTime lastDailyResetAt;

    @Column(name = "last_monthly_reset_at")
    private LocalDateTime lastMonthlyResetAt;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public SpendingLimit(Long employeeId, Long categoryId, Long dailyLimit, Long monthlyLimit) {
        this.id = new SpendingLimitId(employeeId, categoryId);
        this.dailyLimit = dailyLimit;
        this.monthlyLimit = monthlyLimit;
    }

    public Long getRemainingMonthly() {
        return monthlyLimit - monthlyUsed;
    }

    public void checkAndReset() {
        ZonedDateTime nowZoned = ZonedDateTime.now(ZoneId.of("Asia/Seoul"));
        LocalDateTime now = nowZoned.toLocalDateTime();
        
        if (lastDailyResetAt == null || !lastDailyResetAt.toLocalDate().isEqual(now.toLocalDate())) {
            this.dailyUsed = 0L;
            this.lastDailyResetAt = now;
        }
        if (lastMonthlyResetAt == null || lastMonthlyResetAt.getMonth() != now.getMonth() || lastMonthlyResetAt.getYear() != now.getYear()) {
            this.monthlyUsed = 0L;
            this.lastMonthlyResetAt = now;
        }
    }

    public void use(Long amount) {
        checkAndReset();
        this.dailyUsed += amount;
        this.monthlyUsed += amount;
    }

    public void refund(Long amount) {
        this.dailyUsed -= amount;
        this.monthlyUsed -= amount;
    }

    @Embeddable
    @Getter
    @NoArgsConstructor(access = AccessLevel.PROTECTED)
    public static class SpendingLimitId implements Serializable {
        @Column(name = "employee_id")
        private Long employeeId;

        @Column(name = "category_id")
        private Long categoryId;

        public SpendingLimitId(Long employeeId, Long categoryId) {
            this.employeeId = employeeId;
            this.categoryId = categoryId;
        }

        @Override
        public boolean equals(Object o) {
            if (this == o) return true;
            if (o == null || getClass() != o.getClass()) return false;
            SpendingLimitId that = (SpendingLimitId) o;
            return Objects.equals(employeeId, that.employeeId) &&
                   Objects.equals(categoryId, that.categoryId);
        }

        @Override
        public int hashCode() {
            return Objects.hash(employeeId, categoryId);
        }
    }
}
