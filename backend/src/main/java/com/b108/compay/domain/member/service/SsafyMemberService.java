package com.b108.compay.domain.member.service;

import com.b108.compay.domain.employee.entity.Employee;
import com.b108.compay.domain.employee.repository.EmployeeRepository;
import com.b108.compay.domain.member.dto.SsafyMemberDto;
import com.b108.compay.global.exception.CustomException;
import com.b108.compay.global.exception.ErrorCode;
import com.b108.compay.global.infra.ssafy.SsafyFinanceClient;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class SsafyMemberService {

    private final SsafyFinanceClient ssafyFinanceClient;
    private final EmployeeRepository employeeRepository;

    /**
     * 사원을 SSAFY 금융 회원으로 등록
     */
    public SsafyMemberDto.Response registerMember(String loginId) {
        validateLoginId(loginId);

        Employee employee = employeeRepository.findByLoginId(loginId)
                .orElseThrow(() -> new CustomException(ErrorCode.EMPLOYEE_NOT_FOUND));

        validateEmployeeEmail(employee);

        return registerMemberByEmail(employee.getEmail());
    }

    /**
     * 이메일(userId)로 SSAFY 금융 회원 등록 (엔티티 없이 등록 가능)
     */
    public SsafyMemberDto.Response registerMemberByEmail(String email) {
        if (email == null || email.isBlank()) {
            throw new CustomException(ErrorCode.INVALID_PARAMETER);
        }

        SsafyMemberDto.Request request = SsafyMemberDto.Request.builder()
                .userId(email)
                .build();

        return ssafyFinanceClient.post("/member", request, SsafyMemberDto.Response.class);
    }

    /**
     * SSAFY 금융 회원 정보 조회 (userId/email 기준)
     */
    public SsafyMemberDto.Response searchMember(String userId) {
        validateUserId(userId);

        SsafyMemberDto.Request request = SsafyMemberDto.Request.builder()
                .userId(userId)
                .build();

        return ssafyFinanceClient.post("/member/search", request, SsafyMemberDto.Response.class);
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
