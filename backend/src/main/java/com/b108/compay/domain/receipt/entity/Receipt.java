package com.b108.compay.domain.receipt.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;

@Entity
@Table(name = "receipt")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Receipt {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "receipt_id")
    private Long id;

    @Column(name = "request_id", nullable = false)
    private Long requestId;

    @Column(name = "image_url", length = 500)
    private String imageUrl;

    @Enumerated(EnumType.STRING)
    @org.hibernate.annotations.JdbcTypeCode(org.hibernate.type.SqlTypes.NAMED_ENUM)
    @Column(name = "ocr_status")
    private OcrStatus ocrStatus;

    @Column(name = "store_name", length = 100)
    private String storeName;

    @Column(name = "receipt_total_amount")
    private Long receiptTotalAmount;

    @Column(name = "receipt_date")
    private LocalDateTime receiptDate;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "ocr_raw_data", columnDefinition = "jsonb")
    private String ocrRawData;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public static Receipt create(Long requestId, String imageUrl) {
        Receipt receipt = new Receipt();
        receipt.requestId = requestId;
        receipt.imageUrl = imageUrl;
        receipt.ocrStatus = OcrStatus.PENDING;
        return receipt;
    }

    @Builder
    public Receipt(Long requestId, String imageUrl, String storeName, Long receiptTotalAmount, LocalDateTime receiptDate, OcrStatus ocrStatus, String ocrRawData) {
        this.requestId = requestId;
        this.imageUrl = imageUrl;
        this.storeName = storeName;
        this.receiptTotalAmount = receiptTotalAmount;
        this.receiptDate = receiptDate;
        this.ocrStatus = ocrStatus != null ? ocrStatus : OcrStatus.SUCCESS;
        this.ocrRawData = ocrRawData;
    }
}
