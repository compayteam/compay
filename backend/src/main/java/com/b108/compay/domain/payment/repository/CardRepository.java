package com.b108.compay.domain.payment.repository;

import com.b108.compay.domain.payment.entity.Card;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CardRepository extends JpaRepository<Card, Long> {
    List<Card> findByEmployeeId(Long employeeId);
}
