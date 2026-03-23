package com.compay.batch.repository;

import com.compay.batch.domain.CronJobRun;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CronJobRunRepository extends JpaRepository<CronJobRun, Long> {
}
