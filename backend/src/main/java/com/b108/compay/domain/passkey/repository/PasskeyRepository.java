package com.b108.compay.domain.passkey.repository;

import com.b108.compay.domain.passkey.entity.Passkey;
import com.b108.compay.domain.passkey.entity.PasskeyType;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PasskeyRepository extends JpaRepository<Passkey, Long> {

    Optional<Passkey> findByEmployeeIdAndType(Long employeeId, PasskeyType type);

    Optional<Passkey> findByEmployeeIdAndTypeAndIsActiveTrue(Long employeeId, PasskeyType type);

    boolean existsByEmployeeIdAndTypeAndIsActiveTrue(Long employeeId, PasskeyType type);
}
