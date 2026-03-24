package com.compay.batch.lib;

import com.compay.batch.domain.CronJob;
import com.compay.batch.domain.CronJobRun;
import com.compay.batch.domain.JobRunStatus;
import com.compay.batch.repository.CronJobRepository;
import com.compay.batch.repository.CronJobRunRepository;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class BatchLockManagerTest {

    @Mock
    private CronJobRepository cronJobRepository;

    @Mock
    private CronJobRunRepository cronJobRunRepository;

    @InjectMocks
    private BatchLockManager batchLockManager;

    @Test
    @DisplayName("락 획득 성공 시 TRUE를 반환하고 실행 이력을 생성한다")
    void tryLock_Success() {
        // given
        String jobName = "test_job";
        CronJob cronJob = new CronJob();
        cronJob.setId(1L);
        cronJob.setJobName(jobName);

        when(cronJobRepository.tryAdvisoryLock(anyString())).thenReturn(true);
        when(cronJobRepository.findByJobName(jobName)).thenReturn(Optional.of(cronJob));
        when(cronJobRunRepository.save(any(CronJobRun.class))).thenAnswer(i -> {
            CronJobRun saved = i.getArgument(0);
            saved.setId(10L); // Set a dummy ID
            return saved;
        });

        // when
        Long resultRunId = batchLockManager.startJob(jobName);

        // then
        assertThat(resultRunId).isNotNull();
        verify(cronJobRunRepository, times(1)).save(any(CronJobRun.class));
    }

    @Test
    @DisplayName("락 획득 실패 시 FALSE를 반환한다")
    void tryLock_Fail() {
        // given
        String jobName = "test_job";
        when(cronJobRepository.tryAdvisoryLock(jobName)).thenReturn(false);

        // when
        Long resultRunId = batchLockManager.startJob(jobName);

        // then
        assertThat(resultRunId).isNull();
    }

    @Test
    @DisplayName("성공 종료 시 상태를 SUCCESS로 업데이트한다")
    void releaseLock_Success() {
        // given
        String jobName = "test_job";
        Long runId = 1L;
        CronJob cronJob = new CronJob();
        cronJob.setJobName(jobName);
        CronJobRun run = new CronJobRun();
        run.setId(runId);
        run.setCronJob(cronJob);
        
        when(cronJobRunRepository.findById(runId)).thenReturn(Optional.of(run));

        // when
        batchLockManager.finishJob(runId, 100);

        // then
        assertThat(run.getStatus()).isEqualTo(JobRunStatus.SUCCESS);
        assertThat(run.getProcessedCount()).isEqualTo(100);
    }
}
