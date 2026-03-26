package com.b108.compay.domain.payment.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "category")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Category {

    @Id
    @Column(name = "category_id", length = 30)
    private String id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "category_code", nullable = false, length = 50)
    private String categoryCode;

    public Category(String id, String name, String categoryCode) {
        this.id = id;
        this.name = name;
        this.categoryCode = categoryCode;
    }
}
