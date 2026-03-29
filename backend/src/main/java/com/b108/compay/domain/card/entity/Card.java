package com.b108.compay.domain.card.entity;

import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "card")
public class Card {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "card_id")
    private Long id;

    @Column(name = "department_id")
    private Long departmentId;

    @Column(name = "employee_id")
    private Long employeeId;

    @Column(name = "card_name", nullable = false, length = 50)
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

    @Column(name = "card_number", nullable = false, length = 255)
    private String cardNumber;

    @Column(name = "is_auto_payment_consented", nullable = false)
    private Boolean isAutoPaymentConsented = false;

    @Column(name = "auto_payment_consented_at")
    private LocalDateTime autoPaymentConsentedAt;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public Card() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getDepartmentId() { return departmentId; }
    public void setDepartmentId(Long departmentId) { this.departmentId = departmentId; }
    public Long getEmployeeId() { return employeeId; }
    public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }
    public String getCardName() { return cardName; }
    public void setCardName(String cardName) { this.cardName = cardName; }
    public String getCardNumberEnc() { return cardNumberEnc; }
    public void setCardNumberEnc(String cardNumberEnc) { this.cardNumberEnc = cardNumberEnc; }
    public String getExpiryDateEnc() { return expiryDateEnc; }
    public void setExpiryDateEnc(String expiryDateEnc) { this.expiryDateEnc = expiryDateEnc; }
    public String getCvcEnc() { return cvcEnc; }
    public void setCvcEnc(String cvcEnc) { this.cvcEnc = cvcEnc; }
    public CardStatus getStatus() { return status; }
    public void setStatus(CardStatus status) { this.status = status; }
    public String getCardNumber() { return cardNumber; }
    public void setCardNumber(String cardNumber) { this.cardNumber = cardNumber; }
    public Boolean getIsAutoPaymentConsented() { return isAutoPaymentConsented; }
    public void setIsAutoPaymentConsented(Boolean isAutoPaymentConsented) { this.isAutoPaymentConsented = isAutoPaymentConsented; }
    public LocalDateTime getAutoPaymentConsentedAt() { return autoPaymentConsentedAt; }
    public void setAutoPaymentConsentedAt(LocalDateTime autoPaymentConsentedAt) { this.autoPaymentConsentedAt = autoPaymentConsentedAt; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }

    public void terminate() {
        this.status = CardStatus.TERMINATED;
    }

    public static CardBuilder builder() {
        return new CardBuilder();
    }

    public static class CardBuilder {
        private Long departmentId;
        private Long employeeId;
        private String cardName;
        private String cardNumberEnc;
        private String expiryDateEnc;
        private String cvcEnc;
        private String cardNumber;
        private Boolean isAutoPaymentConsented;
        private LocalDateTime autoPaymentConsentedAt;

        public CardBuilder departmentId(Long departmentId) { this.departmentId = departmentId; return this; }
        public CardBuilder employeeId(Long employeeId) { this.employeeId = employeeId; return this; }
        public CardBuilder cardName(String cardName) { this.cardName = cardName; return this; }
        public CardBuilder cardNumberEnc(String cardNumberEnc) { this.cardNumberEnc = cardNumberEnc; return this; }
        public CardBuilder expiryDateEnc(String expiryDateEnc) { this.expiryDateEnc = expiryDateEnc; return this; }
        public CardBuilder cvcEnc(String cvcEnc) { this.cvcEnc = cvcEnc; return this; }
        public CardBuilder cardNumber(String cardNumber) { this.cardNumber = cardNumber; return this; }
        public CardBuilder isAutoPaymentConsented(Boolean isAutoPaymentConsented) { this.isAutoPaymentConsented = isAutoPaymentConsented; return this; }
        public CardBuilder autoPaymentConsentedAt(LocalDateTime autoPaymentConsentedAt) { this.autoPaymentConsentedAt = autoPaymentConsentedAt; return this; }

        public Card build() {
            Card card = new Card();
            card.setDepartmentId(departmentId);
            card.setEmployeeId(employeeId);
            card.setCardName(cardName);
            card.setCardNumberEnc(cardNumberEnc);
            card.setExpiryDateEnc(expiryDateEnc);
            card.setCvcEnc(cvcEnc);
            card.setCardNumber(cardNumber);
            card.setIsAutoPaymentConsented(isAutoPaymentConsented != null ? isAutoPaymentConsented : false);
            card.setAutoPaymentConsentedAt(autoPaymentConsentedAt);
            card.setStatus(CardStatus.ACTIVE);
            return card;
        }
    }
}
