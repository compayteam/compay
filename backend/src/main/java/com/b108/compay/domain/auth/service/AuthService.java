package com.b108.compay.domain.auth.service;

import com.b108.compay.domain.auth.dto.ChangePasswordRequestDto;
import com.b108.compay.domain.auth.dto.ChangePasswordResponseDto;
import com.b108.compay.domain.auth.dto.LoginRequestDto;
import com.b108.compay.domain.auth.dto.LoginResponseDto;
import com.b108.compay.domain.card.repository.CardRepository;
import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.CompanyRepository;
import com.b108.compay.domain.employee.repository.DepartmentRepository;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.OffsetDateTime;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final EmployeeRepository employeeRepository;
    private final PasswordEncoder passwordEncoder;
    private final CardRepository cardRepository;
    private final CompanyRepository companyRepository;
    private final DepartmentRepository departmentRepository;
    private final com.b108.compay.global.security.JwtProvider jwtProvider;

    public LoginResponseDto login(LoginRequestDto request) {
        Employee employee = employeeRepository.findByLoginId(request.getLoginId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CREDENTIALS));

        if (!passwordEncoder.matches(request.getPassword(), employee.getPasswordHash())) {
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        if (employee.getIsBlocked()) {
            throw new CustomException(ErrorCode.ACCOUNT_BLOCKED);
        }

        return generateLoginResponse(employee.getEmployeeId());
    }

    public LoginResponseDto generateLoginResponse(Long employeeId) {
        Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        boolean hasRegisteredCard = !cardRepository.findByEmployeeIdAndDepartmentIdIsNull(employee.getEmployeeId()).isEmpty();

        String companyName = companyRepository.findById(employee.getCompanyId())
                .map(com.b108.compay.domain.employee.entity.Company::getName)
                .orElse("-");

        String departmentName = departmentRepository.findById(employee.getDepartmentId())
                .map(com.b108.compay.domain.employee.entity.Department::getName)
                .orElse("-");

        LoginResponseDto.EmployeeDto employeeDto = LoginResponseDto.EmployeeDto.builder()
                .employeeId(employee.getEmployeeId())
                .companyId(employee.getCompanyId())
                .departmentId(employee.getDepartmentId())
                .loginId(employee.getLoginId())
                .email(employee.getEmail())
                .name(employee.getName())
                .position(employee.getPosition())
                .companyName(companyName)
                .departmentName(departmentName)
                .role("EMPLOYEE")
                .isFirstLogin(employee.getIsFirstLogin())
                .isBlocked(employee.getIsBlocked())
                .hasRegisteredCard(hasRegisteredCard)
                .build();

        return LoginResponseDto.builder()
                .accessToken(jwtProvider.createAccessToken(employee.getEmployeeId(), "EMPLOYEE"))
                .refreshToken(jwtProvider.createRefreshToken(employee.getEmployeeId(), "EMPLOYEE"))
                .employee(employeeDto)
                .build();
    }

    @Transactional
    public ChangePasswordResponseDto changeFirstPassword(ChangePasswordRequestDto request) {
        Employee employee = employeeRepository.findByLoginId(request.getLoginId())
                .orElseThrow(() -> new CustomException(ErrorCode.INVALID_CREDENTIALS));

        if (!employee.getIsFirstLogin()) {
            throw new CustomException(ErrorCode.FIRST_LOGIN_REQUIRED);
        }

        if (!passwordEncoder.matches(request.getTempPassword(), employee.getPasswordHash())) {
            throw new CustomException(ErrorCode.INVALID_CREDENTIALS);
        }

        if (!request.getNewPassword().equals(request.getNewPasswordConfirm())) {
            throw new CustomException(ErrorCode.PASSWORD_MISMATCH);
        }

        String passwordRegex = "^(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*#?&])[A-Za-z\\d@$!%*#?&]{8,20}$";
        if (!request.getNewPassword().matches(passwordRegex)) {
            throw new CustomException(ErrorCode.INVALID_PASSWORD_FORMAT);
        }

        employee.updatePassword(passwordEncoder.encode(request.getNewPassword()));

        return ChangePasswordResponseDto.builder()
                .employeeId(employee.getEmployeeId())
                .isFirstLogin(employee.getIsFirstLogin())
                .changedAt(OffsetDateTime.now())
                .build();
    }
}
