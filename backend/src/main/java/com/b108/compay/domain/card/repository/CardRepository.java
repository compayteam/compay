package com.b108.compay.domain.card.repository;

import com.b108.compay.domain.card.entity.Card;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CardRepository extends JpaRepository<Card, Long> {
    List<Card> findByEmployeeId(Long employeeId);

    List<Card> findByEmployeeIdAndDepartmentIdIsNull(Long employeeId);
    
    java.util.Optional<Card> findFirstByEmployeeIdAndDepartmentIdIsNotNull(Long employeeId);
    
    java.util.Optional<Card> findFirstByEmployeeIdAndDepartmentIdIsNull(Long employeeId);
}
