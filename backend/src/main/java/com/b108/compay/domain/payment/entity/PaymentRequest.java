package com.b108.compay.domain.payment.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.math.BigDecimal;
import com.github.f4b6a3.tsid.TsidCreator;

import org.springframework.data.domain.Persistable;

@Entity
@Table(name = "request")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class PaymentRequest implements Persistable<Long> {

    @Id
    @Column(name = "request_id")
    private Long id;

    @Column(name = "employee_id", nullable = false)
    private Long employeeId;

    @Column(name = "merchant_id", nullable = false)
    private Long merchantId;

    @Column(name = "category_id", nullable = false, length = 30)
    private String categoryId;

    @Column(name = "total_amount", nullable = false)
    private Long totalAmount;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "status", nullable = false)
    private RequestStatus status = RequestStatus.PENDING;

    @Column(name = "location_latitude", precision = 10, scale = 7)
    private BigDecimal latitude;

    @Column(name = "location_longitude", precision = 10, scale = 7)
    private BigDecimal longitude;

    @Column(name = "is_fds_flagged", nullable = false)
    private Boolean isFdsFlagged = false;

    public PaymentRequest(Long employeeId, Long merchantId, String categoryId, Long totalAmount) {
        this.employeeId = employeeId;
        this.merchantId = merchantId;
        this.categoryId = categoryId;
        this.totalAmount = totalAmount;
    }

    public void flagFds() {
        this.isFdsFlagged = true;
    }

    public void cancel() {
        this.status = RequestStatus.CANCELLED;
    }

    public static PaymentRequest createCompletedCopy(PaymentRequest pendingRequest) {
        PaymentRequest completed = new PaymentRequest(
                pendingRequest.getEmployeeId(),
                pendingRequest.getMerchantId(),
                pendingRequest.getCategoryId(),
                pendingRequest.getTotalAmount()
        );
        completed.status = RequestStatus.COMPLETED;
        completed.latitude = pendingRequest.getLatitude();
        completed.longitude = pendingRequest.getLongitude();
        completed.isFdsFlagged = pendingRequest.getIsFdsFlagged();
        return completed;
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
