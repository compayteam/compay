package com.b108.compay.domain.employee.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.b108.compay.domain.employee.entity.Employee;

import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {

    Optional<Employee> findByLoginId(String loginId);
}
