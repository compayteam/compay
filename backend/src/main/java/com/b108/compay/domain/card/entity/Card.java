package com.b108.compay.domain.card.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "card")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "card_id")
    private Long id;

    @Column(name = "department_id")
    private Long departmentId;

    @Column(name = "employee_id")
    private Long employeeId;

    @Column(name = "card_name", length = 50)
    private String cardName;

    @Column(name = "card_number_enc", nullable = false, length = 255)
    private String cardNumberEnc;

    @Column(name = "expiry_date_enc", nullable = false, length = 50)
    private String expiryDateEnc;

    @Column(name = "cvc_enc", nullable = false, length = 50)
    private String cvcEnc;

    @Enumerated(EnumType.STRING)
    @org.hibernate.annotations.JdbcTypeCode(org.hibernate.type.SqlTypes.NAMED_ENUM)
    @Column(name = "status", nullable = false)
    private CardStatus status = CardStatus.ACTIVE;

    @Column(name = "card_number", length = 255)
    private String cardNumber;

    @Column(name = "is_auto_payment_consented", nullable = false)
    private boolean isAutoPaymentConsented = false;

    @Column(name = "auto_payment_consented_at")
    private LocalDateTime autoPaymentConsentedAt;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Builder
    public Card(Long departmentId, Long employeeId, String cardName,
            String cardNumberEnc, String expiryDateEnc, String cvcEnc,
<<<<<<< HEAD
            Boolean isAutoPaymentConsented, LocalDateTime autoPaymentConsentedAt) {
=======
            String cardNumber, boolean isAutoPaymentConsented, LocalDateTime autoPaymentConsentedAt) {
>>>>>>> 5a04beb (feat: 카드 관련 api)
        this.departmentId = departmentId;
        this.employeeId = employeeId;
        this.cardName = cardName;
        this.cardNumberEnc = cardNumberEnc;
        this.expiryDateEnc = expiryDateEnc;
        this.cvcEnc = cvcEnc;
        this.cardNumber = cardNumber;
        this.isAutoPaymentConsented = isAutoPaymentConsented;
        this.autoPaymentConsentedAt = autoPaymentConsentedAt;
        this.status = CardStatus.ACTIVE;
        this.isAutoPaymentConsented = isAutoPaymentConsented != null ? isAutoPaymentConsented : false;
        this.autoPaymentConsentedAt = autoPaymentConsentedAt;
    }
}
