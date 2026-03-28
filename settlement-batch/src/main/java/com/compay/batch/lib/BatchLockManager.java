package com.compay.batch.lib;

import com.compay.batch.domain.CronJob;
import com.compay.batch.domain.CronJobRun;
import com.compay.batch.domain.JobRunStatus;
import com.compay.batch.repository.CronJobRepository;
import com.compay.batch.repository.CronJobRunRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Slf4j
@Component
@RequiredArgsConstructor
public class BatchLockManager {

    private final CronJobRepository cronJobRepository;
    private final CronJobRunRepository cronJobRunRepository;

    /**
     * 배치를 위한 락을 획득하고 실행 이력을 생성합니다.
     */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public Long startJob(String jobName, LocalDate targetDate) {
        // 1. PostgreSQL Advisory Lock 시도
        if (!cronJobRepository.tryAdvisoryLock(jobName)) {
            log.info(">>>> Job '{}' is already running (Advisory Lock failed). Skipping...", jobName);
            return null;
        }

        // 2. cron_jobs 테이블 상태 확인 및 업데이트
        CronJob cronJob = cronJobRepository.findByJobName(jobName)
                .orElseGet(() -> {
                    CronJob newJob = new CronJob();
                    newJob.setJobName(jobName);
                    return cronJobRepository.save(newJob);
                });

        if (Boolean.TRUE.equals(cronJob.getIsRunning())) {
            log.info(">>>> Job '{}' is already marked as running in DB. Skipping...", jobName);
            // 락은 획득했지만 DB상 running이면 락 해제 후 종료
            cronJobRepository.unlockAdvisoryLock(jobName);
            return null;
        }

        cronJob.setIsRunning(true);
        cronJob.setLastRunAt(LocalDateTime.now());
        cronJobRepository.save(cronJob);

        // 3. 실행 이력 생성
        CronJobRun run = new CronJobRun();
        run.setCronJob(cronJob);
        run.setStatus(JobRunStatus.RUNNING);
        run.setStartedAt(LocalDateTime.now());
        run.setTargetDate(targetDate);
        CronJobRun savedRun = cronJobRunRepository.save(run);

        log.info(">>>> Job '{}' started successfully. Run ID: {}", jobName, savedRun.getId());
        return savedRun.getId();
    }

    /**
     * 배치를 성공적으로 종료하고 락을 해제합니다.
     */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void finishJob(Long runId, Integer processedCount, String jobMetadata) {
        CronJobRun run = cronJobRunRepository.findById(runId)
                .orElseThrow(() -> new IllegalArgumentException("Run not found for ID: " + runId));

        run.setStatus(JobRunStatus.SUCCESS);
        run.setFinishedAt(LocalDateTime.now());
        run.setProcessedCount(processedCount);
        run.setJobMetadata(jobMetadata);

        CronJob cronJob = run.getCronJob();
        cronJob.setIsRunning(false);
        cronJob.setLastSuccessAt(LocalDateTime.now());

        cronJobRepository.unlockAdvisoryLock(cronJob.getJobName());
        log.info(">>>> Job '{}' finished successfully. Processed: {}", cronJob.getJobName(), processedCount);
    }

    /**
     * 배치 실패 시 상태를 업데이트하고 락을 해제합니다.
     */
    @Transactional(propagation = Propagation.REQUIRES_NEW)
    public void failJob(Long runId, String errorMessage) {
        cronJobRunRepository.findById(runId).ifPresent(run -> {
            run.setStatus(JobRunStatus.FAILED);
            run.setFinishedAt(LocalDateTime.now());
            run.setErrorMessage(errorMessage);

            CronJob cronJob = run.getCronJob();
            cronJob.setIsRunning(false);

            cronJobRepository.unlockAdvisoryLock(cronJob.getJobName());
            log.error(">>>> Job '{}' failed. Error: {}", cronJob.getJobName(), errorMessage);
        });
    }
}
