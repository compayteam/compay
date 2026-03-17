package com.compay.batch.job;

import com.compay.batch.lib.BatchLockManager;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.JobExecution;
import org.springframework.batch.core.JobExecutionListener;
import org.springframework.batch.core.ExitStatus;
import org.springframework.batch.core.BatchStatus;
import org.springframework.stereotype.Component;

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
        Long runId = batchLockManager.startJob(JOB_NAME);
        
        if (runId == null) {
            log.warn(">>>> Job aborted due to lock failure.");
            jobExecution.setStatus(BatchStatus.FAILED);
            jobExecution.setExitStatus(new ExitStatus("FAILED", "Could not acquire lock"));
            throw new RuntimeException("Job aborted: lock already held or failure in startJob");
        }

        jobExecution.getExecutionContext().putLong(RUN_ID_KEY, runId);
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
            batchLockManager.finishJob(runId, totalProcessed);
        } else {
            String errorMsg = jobExecution.getAllFailureExceptions().isEmpty() ? 
                    "Unknown Error" : jobExecution.getAllFailureExceptions().get(0).getMessage();
            batchLockManager.failJob(runId, errorMsg);
        }
        log.info(">>>> Settlement Job finished. Status: {}", jobExecution.getStatus());
    }
}
