package com.b108.compay.domain.passkey.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.annotations.UpdateTimestamp;
import org.hibernate.type.SqlTypes;

import java.time.LocalDateTime;

@Entity
@Table(name = "passkey")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Passkey {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "passkey_id")
    private Long passkeyId;

    @Column(name = "employee_id", nullable = false)
    private Long employeeId;

    @Enumerated(EnumType.STRING)
    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "type", nullable = false)
    private PasskeyType type;

    @Column(name = "credential_hash", nullable = false, columnDefinition = "TEXT")
    private String credentialHash;

    @Column(name = "is_active", nullable = false)
    private Boolean isActive = true;

    // BIOMETRIC 전용 필드 (PIN은 NULL)
    @Column(name = "device_id", length = 255)
    private String deviceId;

    @Column(name = "credential_id", columnDefinition = "TEXT")
    private String credentialId;

    @Column(name = "device_name", length = 100)
    private String deviceName;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @Builder
    public Passkey(Long employeeId, PasskeyType type, String credentialHash,
            String deviceId, String credentialId, String deviceName) {
        this.employeeId = employeeId;
        this.type = type;
        this.credentialHash = credentialHash;
        this.deviceId = deviceId;
        this.credentialId = credentialId;
        this.deviceName = deviceName;
        this.isActive = true;
    }

    public void updateCredentialHash(String newCredentialHash) {
        this.credentialHash = newCredentialHash;
    }

    public void deactivate() {
        this.isActive = false;
    }
}
