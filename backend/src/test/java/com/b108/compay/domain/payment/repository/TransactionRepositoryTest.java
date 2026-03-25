package com.b108.compay.domain.payment.repository;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.time.LocalDateTime;

import static org.assertj.core.api.Assertions.assertThat;
import org.springframework.boot.test.autoconfigure.jdbc.AutoConfigureTestDatabase;

@DataJpaTest
@AutoConfigureTestDatabase(replace = AutoConfigureTestDatabase.Replace.NONE)
class TransactionRepositoryTest {

    @Autowired
    private TransactionRepository transactionRepository;

    @Test
    @DisplayName("최근 결제 건수 조회 컴파일 및 쿼리 실행 성공 테스트")
    void executeNativeQueriesSuccessfully() {
        // given
        Long employeeId = 1L;
        Long cardId = 1L;
        Long amount = 50000L;
        LocalDateTime since = LocalDateTime.now().minusMinutes(10);

        // when (테스트 DB에는 데이터가 없으므로 결과는 0이지만, 에러 없이 쿼리가 해석되고 실행되는지를 검증)
        long count1 = transactionRepository.countRecentByEmployeeAndCard(employeeId, cardId, since);
        long count2 = transactionRepository.countRecentSameAmountByEmployeeAndCard(employeeId, cardId, amount, since);

        // then
        assertThat(count1).isGreaterThanOrEqualTo(0);
        assertThat(count2).isGreaterThanOrEqualTo(0);
    }
}
