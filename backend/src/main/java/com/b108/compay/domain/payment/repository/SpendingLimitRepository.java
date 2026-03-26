package com.b108.compay.domain.payment.repository;

import com.b108.compay.domain.payment.entity.SpendingLimit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SpendingLimitRepository extends JpaRepository<SpendingLimit, SpendingLimit.SpendingLimitId> {
    List<SpendingLimit> findByIdEmployeeId(Long employeeId);
    Optional<SpendingLimit> findByIdEmployeeIdAndIdCategoryId(Long employeeId, String categoryId);
}
