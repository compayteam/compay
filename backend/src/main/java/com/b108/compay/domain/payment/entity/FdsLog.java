package com.b108.compay.domain.payment.entity;

import com.github.f4b6a3.tsid.TsidCreator;
import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import org.springframework.data.domain.Persistable;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import com.github.f4b6a3.tsid.TsidCreator;

@Entity
@Table(name = "fds_log")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class FdsLog implements Persistable<Long> {

    @Id
    @Column(name = "fds_log_id")
    private Long id;

    @Column(name = "transaction_id", nullable = false)
    private Long transactionId;

    @Column(name = "employee_id", nullable = false)
    private Long employeeId;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "detection_type", nullable = false)
    private FdsDetectionType detectionType;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "severity", nullable = false)
    private FdsSeverity severity = FdsSeverity.LOW;

    @Column(name = "description")
    private String description;

    @Column(name = "amount", nullable = false)
    private Long amount;

    @Column(name = "location_latitude", precision = 10, scale = 7)
    private BigDecimal latitude;

    @Column(name = "location_longitude", precision = 10, scale = 7)
    private BigDecimal longitude;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Builder
    public FdsLog(Long transactionId, Long employeeId, FdsDetectionType detectionType, FdsSeverity severity, String description, Long amount, BigDecimal latitude, BigDecimal longitude) {
        this.transactionId = transactionId;
        this.employeeId = employeeId;
        this.detectionType = detectionType;
        this.severity = severity != null ? severity : FdsSeverity.LOW;
        this.description = description;
        this.amount = amount;
        this.latitude = latitude;
        this.longitude = longitude;
    }

    @Transient
    private boolean isNew = true;

    @Override
    public boolean isNew() {
        return isNew;
    }

    @PrePersist
    public void prePersist() {
        if (this.id == null) {
            this.id = TsidCreator.getTsid().toLong();
        }
        this.isNew = false;
    }

    @PostLoad
    public void postLoad() {
        this.isNew = false;
    }
}
