package com.compay.batch;

import com.compay.batch.domain.*;
import com.compay.batch.lib.BatchLockManager;
import com.compay.batch.lib.S3Uploader;
import com.compay.batch.repository.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.batch.core.*;
import org.springframework.batch.test.JobLauncherTestUtils;
import org.springframework.batch.test.context.SpringBatchTest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.Mockito.when;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.never;

@SpringBootTest
@SpringBatchTest
@ActiveProfiles("test")
class SettlementJobIntegrationTest {

    @Autowired
    private JobLauncherTestUtils jobLauncherTestUtils;

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private CronJobRepository cronJobRepository;

    @MockBean
    private BatchLockManager batchLockManager;

    @Autowired
    private CronJobRunRepository cronJobRunRepository;

    @Autowired
    private SettlementResultRepository settlementResultRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private CardRepository cardRepository;

    @Autowired
    private RequestRepository requestRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @MockBean
    private S3Uploader s3Uploader;

    @BeforeEach
    void setUp() {
        // DB 초기화
        jdbcTemplate.execute("DELETE FROM fds_log");
        jdbcTemplate.execute("DELETE FROM settlement_result");
        jdbcTemplate.execute("DELETE FROM transaction");
        jdbcTemplate.execute("DELETE FROM request");
        jdbcTemplate.execute("DELETE FROM card");
        jdbcTemplate.execute("DELETE FROM employee");
        jdbcTemplate.execute("DELETE FROM department");
        jdbcTemplate.execute("DELETE FROM cron_job_runs");
        jdbcTemplate.execute("DELETE FROM cron_jobs");

        // 기초 데이터 설정 (ID 수동 설정)
        Department itDept = new Department();
        itDept.setId(1L);
        itDept.setName("IT개발팀");
        departmentRepository.save(itDept);

        Employee emp = new Employee();
        emp.setId(1L);
        emp.setName("홍길동");
        emp.setEmail("hong@compay.com");
        emp.setDepartment(itDept);
        employeeRepository.save(emp);

        Card card = new Card();
        card.setId(1L);
        card.setCardNumber("1234-5678");
        card.setDepartment(itDept);
        card.setStatus("ACTIVE");
        cardRepository.save(card);

        Request req = new Request();
        req.setId(1L);
        req.setEmployee(emp);
        req.setTotalAmount(5000L);
        requestRepository.save(req);

        // 테스트용 거래 데이터 (오늘 날짜)
        Transaction t1 = new Transaction();
        t1.setId(1L);
        t1.setRequest(req);
        t1.setCard(card);
        t1.setAmount(5000L);
        t1.setStatus(TransactionStatus.CONFIRMED);
        t1.setApprovedAt(LocalDateTime.now());
        transactionRepository.save(t1);

        // CronJob 마스터 데이터 (Real DB에 저장)
        CronJob job = new CronJob();
        job.setId(1L);
        job.setJobName("settlementJob");
        job.setIsRunning(false);
        cronJobRepository.save(job);

        CronJobRun run = new CronJobRun();
        run.setCronJob(job);
        run.setStatus(JobRunStatus.RUNNING);
        run.setStartedAt(LocalDateTime.now());
        CronJobRun savedRun = cronJobRunRepository.save(run);

        // BatchLockManager 모킹 - DB 락 로직 우회
        when(batchLockManager.startJob(anyString())).thenReturn(savedRun.getId());
        
        // S3 모킹
        when(s3Uploader.uploadFile(any(), anyString())).thenReturn("mock-path");
    }

    @Test
    @DisplayName("전체 정산 배치 Job 실행 성공 테스트")
    void settlementJob_Execution_Success() throws Exception {
        // given
        JobParameters jobParameters = new JobParametersBuilder()
                .addString("targetDate", LocalDate.now().toString())
                .addLong("time", System.currentTimeMillis())
                .toJobParameters();

        // when
        JobExecution jobExecution = jobLauncherTestUtils.launchJob(jobParameters);

        // then
        assertThat(jobExecution.getStatus()).isEqualTo(BatchStatus.COMPLETED);
        
        // 1단계 검증: 트랜잭션 상태가 SETTLED로 변경되었는가
        List<Transaction> transactions = transactionRepository.findAll();
        assertThat(transactions).hasSize(1);
        assertThat(transactions.get(0).getStatus()).isEqualTo(TransactionStatus.SETTLED);

        List<SettlementResult> results = settlementResultRepository.findAll();
        assertThat(results).hasSize(1);
        assertThat(results.get(0).getStatus()).isEqualTo(TransactionStatus.SETTLED);
        
        // 2단계 검증: Tasklet(Step 2, Step 3) 정상 완료 확인
        long completedSteps = jobExecution.getStepExecutions().stream()
                .filter(step -> step.getStatus() == BatchStatus.COMPLETED)
                .count();
        assertThat(completedSteps).isEqualTo(3); // settlementStep, aggregationStep, erpUploadStep
        
        // 3단계 검증: S3 업로드 호출 확인 (normal 파일 업로드 1회 보장)
        verify(s3Uploader, times(1)).uploadFile(any(), argThat(path -> path.contains("normal")));
        // violation 건이 없으므로 violation 업로드는 호출되지 않아야 함
        verify(s3Uploader, never()).uploadFile(any(), argThat(path -> path.contains("violation")));
    }
}
