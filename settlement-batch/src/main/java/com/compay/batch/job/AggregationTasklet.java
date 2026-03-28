package com.compay.batch.job;

import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.StepContribution;
import org.springframework.batch.core.scope.context.ChunkContext;
import org.springframework.batch.core.step.tasklet.Tasklet;
import org.springframework.batch.repeat.RepeatStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class AggregationTasklet implements Tasklet {

    private final JdbcTemplate jdbcTemplate;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Override
    public RepeatStatus execute(StepContribution contribution, ChunkContext chunkContext) throws Exception {
        // JobParameters에서 targetDate 가져오기
        Map<String, Object> jobParameters = chunkContext.getStepContext().getJobParameters();
        String targetDateStr = (String) jobParameters.get("targetDate");
        LocalDate targetDate = (targetDateStr != null) ? 
                LocalDate.parse(targetDateStr, DateTimeFormatter.ISO_DATE) : LocalDate.now().minusDays(1);

        log.info(">>>> Starting Department Aggregation for Date: {}", targetDate);

        String dateFilter = "'" + targetDate + "'";

        // 1. 부서별 법인카드 사용 총액 (SETTLED, SETTLED_VIOLATION 상태 포함, 개인 결제 제외)
        String deptCardSumSql = 
            "SELECT d.name, SUM(t.amount) as total " +
            "FROM transaction t " +
            "JOIN card c ON t.card_id = c.card_id " +
            "JOIN department d ON c.department_id = d.department_id " +
            "WHERE t.status IN ('APPROVED', 'COMPLETED') " +
            "AND t.settled_at IS NOT NULL " +
            "AND t.is_personal = false " +
            "AND CAST(t.approved_at AS DATE) = " + dateFilter + " " +
            "GROUP BY d.name";

        // 2. 부서 소속 사원별 사용 총액 (개인 결제 제외)
        String deptEmployeeSumSql = 
            "SELECT d.name, SUM(t.amount) as total " +
            "FROM transaction t " +
            "JOIN request r ON t.request_id = r.request_id " +
            "JOIN employee e ON r.employee_id = e.employee_id " +
            "JOIN department d ON e.department_id = d.department_id " +
            "WHERE t.status IN ('APPROVED', 'COMPLETED') " +
            "AND t.settled_at IS NOT NULL " +
            "AND t.is_personal = false " +
            "AND CAST(t.approved_at AS DATE) = " + dateFilter + " " +
            "GROUP BY d.name";

        List<Map<String, Object>> cardSums = jdbcTemplate.queryForList(deptCardSumSql);
        List<Map<String, Object>> employeeSums = jdbcTemplate.queryForList(deptEmployeeSumSql);

        // 정합성 검증 및 로그 기록 (실제 운영 환경에선 결과 테이블에 저장)
        log.info(">>>> Aggregation Results:");
        List<Map<String, Object>> aggregationResults = new ArrayList<>();

        for (Map<String, Object> cardSum : cardSums) {
            String deptName = (String) cardSum.get("name");
            Number cardTotalNum = (Number) cardSum.get("total");
            Long cardTotal = cardTotalNum != null ? cardTotalNum.longValue() : 0L;
            
            Long empTotal = employeeSums.stream()
                .filter(m -> m.get("name").equals(deptName))
                .map(m -> {
                    Number total = (Number) m.get("total");
                    return total != null ? total.longValue() : 0L;
                })
                .findFirst()
                .orElse(0L);

            boolean isMatch = cardTotal.equals(empTotal);
            log.info("Dept: [{}], Card Sum: {}, Employee Sum: {}, Match: {}", 
                    deptName, cardTotal, empTotal, isMatch);
            
            aggregationResults.add(Map.of(
                "departmentName", deptName,
                "cardTotal", cardTotal,
                "employeeTotal", empTotal,
                "isMatch", isMatch
            ));

            if (!isMatch) {
                log.error("!!!! Data Inconsistency Detected for Department: {}", deptName);
            }
        }

        // 결과를 JobExecutionContext에 저장하여 Listener에서 DB에 기록할 수 있게 함
        String jsonResults = objectMapper.writeValueAsString(aggregationResults);
        chunkContext.getStepContext().getStepExecution()
                .getJobExecution().getExecutionContext().putString("aggregationResults", jsonResults);

        return RepeatStatus.FINISHED;
    }
}
