package com.b108.compay.domain.card.repository;

import com.b108.compay.domain.card.entity.Card;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CardRepository extends JpaRepository<Card, Long> {
    List<Card> findByEmployeeId(Long employeeId);

    List<Card> findByEmployeeIdAndDepartmentIdIsNull(Long employeeId);
    
    Optional<Card> findFirstByDepartmentIdAndEmployeeIdIsNull(Long departmentId);
}
