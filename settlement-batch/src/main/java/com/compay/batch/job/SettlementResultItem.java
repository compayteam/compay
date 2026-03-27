package com.compay.batch.job;

import com.compay.batch.domain.Transaction;
import lombok.Getter;
import lombok.RequiredArgsConstructor;

import java.time.LocalDateTime;

@Getter
@RequiredArgsConstructor
public class SettlementResultItem {

    private final Transaction transaction;
    private final String violationReason;
    private final LocalDateTime settledAt;
}
