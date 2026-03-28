package com.compay.batch.config;

import com.compay.batch.domain.Transaction;
import com.compay.batch.domain.TransactionStatus;
import com.compay.batch.job.SettlementProcessor;
import com.compay.batch.job.SettlementResultItem;
import com.compay.batch.job.SettlementResultWriter;
import com.compay.batch.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.batch.item.data.RepositoryItemReader;
import org.springframework.batch.item.data.builder.RepositoryItemReaderBuilder;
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

@Slf4j
@Configuration
@RequiredArgsConstructor
public class SettlementStepConfig {

    private final JobRepository jobRepository;
    private final PlatformTransactionManager transactionManager;
    private final TransactionRepository transactionRepository;
    private final SettlementProcessor settlementProcessor;
    private final SettlementResultWriter settlementResultWriter;

    @Bean
    public Step settlementStep() {
        return new StepBuilder("settlementStep", jobRepository)
                .<Transaction, SettlementResultItem>chunk(100, transactionManager)
                .reader(transactionReader(null)) // Spring will inject the value
                .processor(settlementProcessor)
                .writer(settlementResultWriter)
                .build();
    }

    @Bean
    @StepScope
    public RepositoryItemReader<Transaction> transactionReader(
            @Value("#{jobParameters['targetDate']}") String targetDateStr) {
        
        LocalDate targetDate = (targetDateStr != null) ? 
                LocalDate.parse(targetDateStr, DateTimeFormatter.ISO_DATE) : LocalDate.now().minusDays(1);
        
        LocalDateTime startOfDay = targetDate.atStartOfDay();
        LocalDateTime endOfDay = targetDate.atTime(LocalTime.MAX);
        
        log.info(">>>> Settlement Reader: Looking for transactions between {} and {}", startOfDay, endOfDay);

        return new RepositoryItemReaderBuilder<Transaction>()
                .name("transactionReader")
                .repository(transactionRepository)
                .methodName("findByStatusInAndApprovedAtBetweenAndSettledAtIsNull")
                .arguments(java.util.Arrays.asList(TransactionStatus.APPROVED, TransactionStatus.COMPLETED), startOfDay, endOfDay)
                .pageSize(100)
                .sorts(Map.of("id", Sort.Direction.ASC))
                .build();
    }

    
}
