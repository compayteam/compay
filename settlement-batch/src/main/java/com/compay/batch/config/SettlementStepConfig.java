package com.compay.batch.config;

import com.compay.batch.domain.Transaction;
import com.compay.batch.domain.TransactionStatus;
import com.compay.batch.job.SettlementProcessor;
import com.compay.batch.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.batch.item.data.RepositoryItemReader;
import org.springframework.batch.item.data.RepositoryItemWriter;
import org.springframework.batch.item.data.builder.RepositoryItemReaderBuilder;
import org.springframework.batch.item.data.builder.RepositoryItemWriterBuilder;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.domain.Sort;
import org.springframework.transaction.PlatformTransactionManager;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.Map;

@Configuration
@RequiredArgsConstructor
public class SettlementStepConfig {

    private final JobRepository jobRepository;
    private final PlatformTransactionManager transactionManager;
    private final TransactionRepository transactionRepository;
    private final SettlementProcessor settlementProcessor;

    @Bean
    public Step settlementStep() {
        return new StepBuilder("settlementStep", jobRepository)
                .<Transaction, Transaction>chunk(100, transactionManager)
                .reader(transactionReader(null)) // Spring will inject the value
                .processor(settlementProcessor)
                .writer(transactionWriter())
                .build();
    }

    @Bean
    @StepScope
    public RepositoryItemReader<Transaction> transactionReader(
            @Value("#{jobParameters['targetDate']}") String targetDateStr) {
        
        LocalDate targetDate = (targetDateStr != null) ? 
                LocalDate.parse(targetDateStr, DateTimeFormatter.ISO_DATE) : LocalDate.now();
        
        LocalDateTime startOfDay = targetDate.atStartOfDay();
        LocalDateTime endOfDay = targetDate.atTime(LocalTime.MAX);

        return new RepositoryItemReaderBuilder<Transaction>()
                .name("transactionReader")
                .repository(transactionRepository)
                .methodName("findByStatusAndApprovedAtBetween")
                .arguments(TransactionStatus.CONFIRMED, startOfDay, endOfDay)
                .pageSize(100)
                .sorts(Map.of("id", Sort.Direction.ASC))
                .build();
    }

    @Bean
    public RepositoryItemWriter<Transaction> transactionWriter() {
        return new RepositoryItemWriterBuilder<Transaction>()
                .repository(transactionRepository)
                .methodName("save")
                .build();
    }
}
