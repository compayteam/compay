package com.compay.batch.job;

import com.compay.batch.domain.CronJobRun;
import com.compay.batch.domain.SettlementResult;
import com.compay.batch.domain.Transaction;
import com.compay.batch.repository.CronJobRunRepository;
import com.compay.batch.repository.SettlementResultRepository;
import com.compay.batch.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.batch.item.Chunk;
import org.springframework.batch.item.ItemWriter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;

@Component
@StepScope
@RequiredArgsConstructor
public class SettlementResultWriter implements ItemWriter<SettlementResultItem> {

    private final TransactionRepository transactionRepository;
    private final SettlementResultRepository settlementResultRepository;
    private final CronJobRunRepository cronJobRunRepository;

    @Value("#{jobExecutionContext['runId']}")
    private Long runId;

    @Override
    public void write(Chunk<? extends SettlementResultItem> items) {
        if (items == null || items.isEmpty()) {
            return;
        }
        if (runId == null) {
            throw new IllegalStateException("Missing runId in jobExecutionContext");
        }

        CronJobRun run = cronJobRunRepository.findById(runId)
                .orElseThrow(() -> new IllegalArgumentException("Run not found for ID: " + runId));

        List<Transaction> transactions = new ArrayList<>(items.size());
        List<SettlementResult> results = new ArrayList<>(items.size());

        for (SettlementResultItem item : items) {
            Transaction transaction = item.getTransaction();
            transactions.add(transaction);

            SettlementResult result = new SettlementResult();
            result.setTransaction(transaction);
            result.setJobRun(run);
            result.setStatus(transaction.getStatus());
            result.setSettledAt(item.getSettledAt());
            result.setViolationReason(item.getViolationReason());
            results.add(result);
        }

        transactionRepository.saveAll(transactions);
        settlementResultRepository.saveAll(results);
    }
}
