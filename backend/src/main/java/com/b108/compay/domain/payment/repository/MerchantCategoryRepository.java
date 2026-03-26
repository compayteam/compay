package com.b108.compay.domain.payment.repository;

import com.b108.compay.domain.payment.entity.MerchantCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface MerchantCategoryRepository extends JpaRepository<MerchantCategory, String> {
    Optional<MerchantCategory> findByCode(String code);
}
