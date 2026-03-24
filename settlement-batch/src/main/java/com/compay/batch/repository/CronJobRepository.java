package com.compay.batch.repository;

import com.compay.batch.domain.CronJob;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface CronJobRepository extends JpaRepository<CronJob, Long> {

    Optional<CronJob> findByJobName(String jobName);

    /**
     * PostgreSQL Advisory Lock을 사용하여 분산 락을 획득합니다.
     * @param lockId 해시화된 락 ID
     * @return 획득 성공 시 true, 실패 시 false
     */
    @Query(value = "SELECT pg_try_advisory_lock(hashtext(:lockKey))", nativeQuery = true)
    boolean tryAdvisoryLock(@Param("lockKey") String lockKey);

    /**
     * 락을 해제합니다.
     * @param lockId 해시화된 락 ID
     */
    @Query(value = "SELECT pg_advisory_unlock(hashtext(:lockKey))", nativeQuery = true)
    void unlockAdvisoryLock(@Param("lockKey") String lockKey);
}
