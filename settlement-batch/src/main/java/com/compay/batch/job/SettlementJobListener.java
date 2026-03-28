package com.compay.batch.job;

import com.compay.batch.lib.BatchLockManager;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.JobExecution;
import org.springframework.batch.core.JobExecutionListener;
import org.springframework.batch.core.ExitStatus;
import org.springframework.batch.core.BatchStatus;
import org.springframework.stereotype.Component;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

@Slf4j
@Component
@RequiredArgsConstructor
public class SettlementJobListener implements JobExecutionListener {

    private final BatchLockManager batchLockManager;
    private static final String RUN_ID_KEY = "runId";
    private static final String JOB_NAME = "settle_confirmed_transactions";

    @Override
    public void beforeJob(JobExecution jobExecution) {
        log.info(">>>> Starting Settlement Job: {}", JOB_NAME);
        try {
            // JobParameters에서 targetDate 가져오기
            String targetDateStr = jobExecution.getJobParameters().getString("targetDate");
            LocalDate targetDate = (targetDateStr != null) ? 
                    LocalDate.parse(targetDateStr, DateTimeFormatter.ISO_DATE) : LocalDate.now().minusDays(1);

            Long runId = batchLockManager.startJob(JOB_NAME, targetDate);
            
            if (runId == null) {
                log.warn(">>>> Job aborted due to lock failure.");
                jobExecution.setStatus(BatchStatus.FAILED);
                jobExecution.setExitStatus(new ExitStatus("FAILED", "Could not acquire lock"));
                throw new RuntimeException("Job aborted: lock already held or failure in startJob");
            }

            jobExecution.getExecutionContext().putLong(RUN_ID_KEY, runId);
        } catch (Exception e) {
            log.error(">>>> ERROR in beforeJob: ", e);
            jobExecution.setStatus(BatchStatus.FAILED);
            jobExecution.setExitStatus(new ExitStatus("FAILED", e.getMessage()));
            throw e; // Rethrow to fail the job
        }
    }

    @Override
    public void afterJob(JobExecution jobExecution) {
        if (!jobExecution.getExecutionContext().containsKey(RUN_ID_KEY)) {
            return;
        }

        Long runId = jobExecution.getExecutionContext().getLong(RUN_ID_KEY);
        // Step들에서 처리된 총 건수 합산 (여기서는 간략하게 Job의 총 처리 건수 활용)
        int totalProcessed = jobExecution.getStepExecutions().stream()
                .mapToInt(se -> (int) se.getWriteCount())
                .sum();

        if (jobExecution.getStatus() == BatchStatus.COMPLETED) {
            try {
                // Aggregation 결과 가져오기
                String metadata = jobExecution.getExecutionContext().getString("aggregationResults");
                batchLockManager.finishJob(runId, totalProcessed, metadata);
            } catch (Exception e) {
                log.error(">>>> Failed to update job status to SUCCESS in DB: {}", e.getMessage());
            }
        } else {
            // 원본 에러 로그 기록 (중요: cleanup 과정에서 에러가 나더라도 원본 사유를 남기기 위함)
            if (!jobExecution.getAllFailureExceptions().isEmpty()) {
                log.error(">>>> Job FAILED with the following exceptions:");
                jobExecution.getAllFailureExceptions().forEach(e -> log.error("Exception: ", e));
            }

            String errorMsg = jobExecution.getAllFailureExceptions().isEmpty() ? 
                    "Unknown Error" : jobExecution.getAllFailureExceptions().get(0).getMessage();
            
            try {
                batchLockManager.failJob(runId, errorMsg);
            } catch (Exception e) {
                log.error(">>>> Failed to update job status to FAILED in DB: {}", e.getMessage());
            }
        }
        log.info(">>>> Settlement Job finished. Status: {}", jobExecution.getStatus());
    }
}
