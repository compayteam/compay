package com.b.compay.domain.member.service;

import com.b.compay.domain.employee.entity.Employee;
import com.b.compay.domain.employee.repository.EmployeeRepository;
import com.b.compay.domain.member.dto.SsMemberDto;
import com.b.compay.global.exception.CustomException;
import com.b.compay.global.exception.ErrorCode;
import com.b.compay.global.infra.ss.SsFinanceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SsMemberService {

    private final SsFinanceClient ssFinanceClient;
    private final EmployeeRepository employeeRepository;

    /**
     * 사원을 SS 금융 회원으로 등록
     */
    public SsMemberDto.Response registerMember(String loginId) {
        validateLoginId(loginId);

        Employee employee = employeeRepository.findByLoginId(loginId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        validateEmployeeEmail(employee);

        return registerMemberByEmail(employee.getEmail());
    }

    /**
     * 이메일(userId)로 SS 금융 회원 등록 (엔티티 없이 등록 가능)
     */
    public SsMemberDto.Response registerMemberByEmail(String email) {
        if (email == null || email.isBlank()) {
            throw new CustomException(ErrorCode.INVALID_PARAMETER);
        }

        SsMemberDto.Request request = SsMemberDto.Request.builder()
                .userId(email)
                .build();

        return ssFinanceClient.post("/member", request, SsMemberDto.Response.class);
    }

    /**
     * SS 금융 회원 정보 조회 (userId/email 기준)
     */
    public SsMemberDto.Response searchMember(String userId) {
        validateUserId(userId);

        SsMemberDto.Request request = SsMemberDto.Request.builder()
                .userId(userId)
                .build();

        return ssFinanceClient.post("/member/search", request, SsMemberDto.Response.class);
    }

    private void validateLoginId(String loginId) {
        if (loginId == null || loginId.isBlank()) {
            throw new CustomException(ErrorCode.MISSING_PARAMETER);
        }
    }

    private void validateEmployeeEmail(Employee employee) {
        if (employee.getEmail() == null || employee.getEmail().isBlank()) {
            throw new CustomException(ErrorCode.INVALID_PARAMETER);
        }
    }

    private void validateUserId(String userId) {
        if (userId == null || userId.isBlank()) {
            throw new CustomException(ErrorCode.MISSING_PARAMETER);
        }
    }
}
