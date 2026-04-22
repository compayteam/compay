package com.b.compay.domain.payment.repository;

import com.b.compay.domain.payment.entity.FdsLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FdsLogRepository extends JpaRepository<FdsLog, Long> {
}
