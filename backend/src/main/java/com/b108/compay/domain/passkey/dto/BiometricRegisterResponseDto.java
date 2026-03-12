package com.b108.compay.domain.passkey.dto;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class BiometricRegisterResponseDto {

    private Long passkeyId;
    private Long employeeId;
    private String type;
    private Boolean isActive;

    @JsonFormat(shape = JsonFormat.Shape.STRING, pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime registeredAt;

    private DeviceInfo deviceInfo;

    @Getter
    @Builder
    public static class DeviceInfo {
        private String deviceId;
        private String deviceName;
    }
}
