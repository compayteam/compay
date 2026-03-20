package com.b108.compay.domain.auth.service;

import com.b108.compay.domain.auth.dto.LoginRequestDto;
import com.b108.compay.domain.auth.dto.LoginResponseDto;
import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;

    public LoginResponseDto login(LoginRequestDto request) {
        Employee employee = employeeRepository.findByLoginId(request.getLoginId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CREDENTIALS));

        if (!passwordEncoder.matches(request.getPassword(), employee.getPasswordHash())) {
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        if (employee.getIsBlocked()) {
            throw new CustomException(ErrorCode.ACCOUNT_BLOCKED);
        }

        LoginResponseDto.EmployeeDto employeeDto = LoginResponseDto.EmployeeDto.builder()
                .employeeId(employee.getEmployeeId())
                .companyId(employee.getCompanyId())
                .departmentId(employee.getDepartmentId())
                .loginId(employee.getLoginId())
                .email(employee.getEmail())
                .name(employee.getName())
                .position(employee.getPosition())
                .role("EMPLOYEE")
                .isFirstLogin(employee.getIsFirstLogin())
                .isBlocked(employee.getIsBlocked())
                .build();

        return LoginResponseDto.builder()
                .accessToken("temp_access_token_to_be_replaced_with_jwt")
                .refreshToken("temp_refresh_token_to_be_replaced_with_jwt")
                .employee(employeeDto)
                .build();
    }
}
