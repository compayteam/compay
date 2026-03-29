package com.b108.compay.domain.auth.dto;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class LoginResponseDto {
    private String accessToken;
    private String refreshToken;
    private EmployeeDto employee;

    @Getter
    @Builder
    public static class EmployeeDto {
        private Long employeeId;
        private Long companyId;
        private Long departmentId;
        private String loginId;
        private String email;
        private String name;
        private String position;
        private String companyName;
        private String departmentName;
        private String role;
        private Boolean isFirstLogin;
        private Boolean isBlocked;
        private Boolean hasRegisteredCard;
    }
}
