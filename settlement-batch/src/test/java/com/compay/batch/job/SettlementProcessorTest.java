package com.compay.batch.job;

import com.compay.batch.domain.*;
import com.compay.batch.repository.FdsLogRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class SettlementProcessorTest {

    @Mock
    private FdsLogRepository fdsLogRepository;

    @Mock
    private com.compay.batch.repository.TransactionRepository transactionRepository;

    @InjectMocks
    private SettlementProcessor settlementProcessor;

    private Transaction transaction;
    private Employee employee;
    private Card card;
    private Department empDept;
    private Department cardDept;

    @BeforeEach
    void setUp() {
        empDept = new Department();
        empDept.setId(1L);
        empDept.setName("IT개발팀");

        cardDept = new Department();
        cardDept.setId(1L);
        cardDept.setName("IT개발팀");

        employee = new Employee();
        employee.setId(1L);
        employee.setDepartment(empDept);

        card = new Card();
        card.setId(1L);
        card.setDepartment(cardDept);

        Request request = new Request();
        request.setId(100L);
        request.setEmployee(employee);
        request.setTotalAmount(10000L);

        transaction = new Transaction();
        transaction.setId(1000L);
        transaction.setRequest(request);
        transaction.setCard(card);
        transaction.setAmount(5000L);
        transaction.setStatus(TransactionStatus.CONFIRMED);
        transaction.setIsPersonal(false);

        // Default: 기정산 금액 0 (lenient 설정으로 호출되지 않는 테스트에서의 에러 방지)
        lenient().when(transactionRepository.sumSettledCorporateAmountByRequestId(anyLong())).thenReturn(0L);
    }

    @Test
    @DisplayName("정상 건 처리: 부서가 일치하고 한도 내라면 SETTLED 상태가 된다")
    void process_NormalCase() throws Exception {
        // given: 부서 일치, 합계 5000 < 한도 10000

        // when
        Transaction result = settlementProcessor.process(transaction);

        // then
        assertThat(result.getStatus()).isEqualTo(TransactionStatus.SETTLED);
        verify(fdsLogRepository, never()).save(any(FdsLog.class));
    }

    @Test
    @DisplayName("정책 제외 처리: isPersonal=true 이면 부서 불일치나 한도 초과라도 정상이 된다 (개인 결제 건)")
    void process_Exclusion_PersonalCard() throws Exception {
        // given: 개인 카드 사용 설정 + 부서 불일치 + 한도 초과 상황
        transaction.setIsPersonal(true);
        card.setDepartment(new Department()); // 부서 다름
        transaction.setAmount(20000L); // 한도(10000) 초과

        // when
        Transaction result = settlementProcessor.process(transaction);

        // then
        assertThat(result.getStatus()).isEqualTo(TransactionStatus.SETTLED);
        verify(fdsLogRepository, never()).save(any(FdsLog.class));
    }

    @Test
    @DisplayName("정책 위반 처리: 법인카드(isPersonal=false)이고 부서가 다르면 SETTLED_VIOLATION 상태가 된다")
    void process_ViolationCase_Department() throws Exception {
        // given: 부서 불일치 설정
        Department otherDept = new Department();
        otherDept.setId(2L);
        otherDept.setName("영업팀");
        card.setDepartment(otherDept);

        // when
        Transaction result = settlementProcessor.process(transaction);

        // then
        assertThat(result.getStatus()).isEqualTo(TransactionStatus.SETTLED_VIOLATION);
        verify(fdsLogRepository, times(1)).save(argThat(log -> 
            log.getDescription().contains("부서 불일치 감지")
        ));
    }

    @Test
    @DisplayName("정책 위반 처리: 법인카드이고 누적 합계가 요청 한도액을 초과하면 SETTLED_VIOLATION 상태가 된다")
    void process_ViolationCase_CumulativeOverLimit() throws Exception {
        // given: 기정산 6000 + 현재 5000 = 11000 (한도 10000 초과)
        when(transactionRepository.sumSettledCorporateAmountByRequestId(100L)).thenReturn(6000L);

        // when
        Transaction result = settlementProcessor.process(transaction);

        // then
        assertThat(result.getStatus()).isEqualTo(TransactionStatus.SETTLED_VIOLATION);
        verify(fdsLogRepository, times(1)).save(argThat(log -> 
            log.getDescription().contains("법인카드 누적 결제 금액 한도 초과") &&
            log.getDescription().contains("기정산: 6000, 현재: 5000, 한도: 10000")
        ));
    }

    @Test
    @DisplayName("정책 위반 처리: 법인카드이고 부서 불일치와 한도 초과가 동시 발생하면 사유가 누적된다")
    void process_ViolationCase_Multiple() throws Exception {
        // given: 부서 불일치 + 누적 한도 초과
        Department otherDept = new Department();
        otherDept.setId(2L);
        card.setDepartment(otherDept);
        when(transactionRepository.sumSettledCorporateAmountByRequestId(100L)).thenReturn(8000L); // 8000 + 5000 > 10000

        // when
        Transaction result = settlementProcessor.process(transaction);

        // then
        assertThat(result.getStatus()).isEqualTo(TransactionStatus.SETTLED_VIOLATION);
        verify(fdsLogRepository, times(1)).save(argThat(log -> {
            String desc = log.getDescription();
            return desc.contains("부서 불일치 감지") && desc.contains("법인카드 누적 결제 금액 한도 초과");
        }));
    }
}
