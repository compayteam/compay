package com.b108.compay.domain.payment.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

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

    @Column(name = "ocr_status", length = 50)
    private String ocrStatus;

    @Column(name = "store_name", length = 100)
    private String storeName;

    @Column(name = "receipt_total_amount")
    private Long receiptTotalAmount;

    @Column(name = "receipt_date")
    private LocalDateTime receiptDate;

    @Column(name = "ocr_raw_data", columnDefinition = "TEXT")
    private String ocrRawData;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;
}
