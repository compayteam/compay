package com.b108.compay.domain.auth.service;

import com.b108.compay.domain.auth.dto.ChangePasswordRequestDto;
import com.b108.compay.domain.auth.dto.ChangePasswordResponseDto;
import com.b108.compay.domain.auth.dto.LoginRequestDto;
import com.b108.compay.domain.auth.dto.LoginResponseDto;
import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.mock;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private EmployeeRepository employeeRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @InjectMocks
    private AuthService authService;

    @Test
    @DisplayName("로그인 성공")
    void login_Success() {
        // given
        LoginRequestDto request = new LoginRequestDto("user123", "password123");
        Employee employee = mock(Employee.class);

        given(employeeRepository.findByLoginId("user123")).willReturn(Optional.of(employee));
        given(employee.getPasswordHash()).willReturn("hashedPassword");
        given(passwordEncoder.matches("password123", "hashedPassword")).willReturn(true);
        given(employee.getIsBlocked()).willReturn(false);

        given(employee.getEmployeeId()).willReturn(1L);
        given(employee.getCompanyId()).willReturn(10L);
        given(employee.getDepartmentId()).willReturn(20L);
        given(employee.getLoginId()).willReturn("user123");
        given(employee.getEmail()).willReturn("user123@test.com");
        given(employee.getName()).willReturn("홍길동");
        given(employee.getPosition()).willReturn("대리");
        given(employee.getIsFirstLogin()).willReturn(false);

        // when
        LoginResponseDto response = authService.login(request);

        // then
        assertThat(response).isNotNull();
        assertThat(response.getAccessToken()).isEqualTo("temp_access_token_to_be_replaced_with_jwt");
        assertThat(response.getEmployee().getLoginId()).isEqualTo("user123");
        assertThat(response.getEmployee().getRole()).isEqualTo("EMPLOYEE");
    }

    @Test
    @DisplayName("존재하지 않는 사용자일 경우 예외 발생")
    void login_UserNotFound() {
        // given
        LoginRequestDto request = new LoginRequestDto("unknown", "password");
        given(employeeRepository.findByLoginId("unknown")).willReturn(Optional.empty());

        // when & then
        assertThatThrownBy(() -> authService.login(request))
                .isInstanceOf(CustomException.class)
                .hasMessage(ErrorCode.INVALID_CREDENTIALS.getMessage());
    }

    @Test
    @DisplayName("비밀번호 불일치일 경우 예외 발생")
    void login_PasswordMismatch() {
        // given
        LoginRequestDto request = new LoginRequestDto("user123", "wrong");
        Employee employee = mock(Employee.class);

        given(employeeRepository.findByLoginId("user123")).willReturn(Optional.of(employee));
        given(employee.getPasswordHash()).willReturn("hashed");
        given(passwordEncoder.matches("wrong", "hashed")).willReturn(false);

        // when & then
        assertThatThrownBy(() -> authService.login(request))
                .isInstanceOf(CustomException.class)
                .hasMessage(ErrorCode.INVALID_CREDENTIALS.getMessage());
    }

    @Test
    @DisplayName("정지된 계정일 경우 예외 발생")
    void login_AccountBlocked() {
        // given
        LoginRequestDto request = new LoginRequestDto("user123", "password123");
        Employee employee = mock(Employee.class);

        given(employeeRepository.findByLoginId("user123")).willReturn(Optional.of(employee));
        given(employee.getPasswordHash()).willReturn("hashed");
        given(passwordEncoder.matches("password123", "hashed")).willReturn(true);
        given(employee.getIsBlocked()).willReturn(true);

        // when & then
        assertThatThrownBy(() -> authService.login(request))
                .isInstanceOf(CustomException.class)
                .hasMessage(ErrorCode.ACCOUNT_BLOCKED.getMessage());
    }

    @Test
    @DisplayName("최초 로그인 비밀번호 변경 성공")
    void changeFirstPassword_Success() {
        // given
        ChangePasswordRequestDto request = new ChangePasswordRequestDto(
                "user123", "temp!", "NewPass123!", "NewPass123!"
        );
        Employee employee = mock(Employee.class);

        given(employeeRepository.findByLoginId("user123")).willReturn(Optional.of(employee));
        given(employee.getPasswordHash()).willReturn("hashedTemp");
        given(passwordEncoder.matches("temp!", "hashedTemp")).willReturn(true);
        given(passwordEncoder.encode("NewPass123!")).willReturn("hashedNewPass");
        given(employee.getEmployeeId()).willReturn(1L);
        given(employee.getIsFirstLogin()).willReturn(false);

        // when
        ChangePasswordResponseDto response = authService.changeFirstPassword(request);

        // then
        assertThat(response).isNotNull();
        assertThat(response.getEmployeeId()).isEqualTo(1L);
        assertThat(response.getIsFirstLogin()).isFalse();
    }

    @Test
    @DisplayName("최초 로그인 비밀번호 변경 실패 - 기존 비밀번호 불일치")
    void changeFirstPassword_WrongTempPassword() {
        // given
        ChangePasswordRequestDto request = new ChangePasswordRequestDto(
                "user123", "wrongTemp!", "NewPass123!", "NewPass123!"
        );
        Employee employee = mock(Employee.class);

        given(employeeRepository.findByLoginId("user123")).willReturn(Optional.of(employee));
        given(employee.getPasswordHash()).willReturn("hashedTemp");
        given(passwordEncoder.matches("wrongTemp!", "hashedTemp")).willReturn(false);

        // when & then
        assertThatThrownBy(() -> authService.changeFirstPassword(request))
                .isInstanceOf(CustomException.class)
                .hasMessage(ErrorCode.INVALID_CREDENTIALS.getMessage());
    }

    @Test
    @DisplayName("최초 로그인 비밀번호 변경 실패 - 새 비밀번호 불일치")
    void changeFirstPassword_PasswordMismatch() {
        // given
        ChangePasswordRequestDto request = new ChangePasswordRequestDto(
                "user123", "temp!", "NewPass123!", "DiffPass123!"
        );
        Employee employee = mock(Employee.class);

        given(employeeRepository.findByLoginId("user123")).willReturn(Optional.of(employee));
        given(employee.getPasswordHash()).willReturn("hashedTemp");
        given(passwordEncoder.matches("temp!", "hashedTemp")).willReturn(true);

        // when & then
        assertThatThrownBy(() -> authService.changeFirstPassword(request))
                .isInstanceOf(CustomException.class)
                .hasMessage(ErrorCode.PASSWORD_MISMATCH.getMessage());
    }

    @Test
    @DisplayName("최초 로그인 비밀번호 변경 실패 - 비밀번호 형식 오류")
    void changeFirstPassword_InvalidFormat() {
        // given
        ChangePasswordRequestDto request = new ChangePasswordRequestDto(
                "user123", "temp!", "short", "short"
        );
        Employee employee = mock(Employee.class);

        given(employeeRepository.findByLoginId("user123")).willReturn(Optional.of(employee));
        given(employee.getPasswordHash()).willReturn("hashedTemp");
        given(passwordEncoder.matches("temp!", "hashedTemp")).willReturn(true);

        // when & then
        assertThatThrownBy(() -> authService.changeFirstPassword(request))
                .isInstanceOf(CustomException.class)
                .hasMessage(ErrorCode.INVALID_PASSWORD_FORMAT.getMessage());
    }
}
