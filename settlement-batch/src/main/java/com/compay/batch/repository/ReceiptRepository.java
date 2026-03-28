package com.compay.batch.repository;

import com.compay.batch.domain.Receipt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ReceiptRepository extends JpaRepository<Receipt, Long> {
    List<Receipt> findByRequestId(Long requestId);
}
