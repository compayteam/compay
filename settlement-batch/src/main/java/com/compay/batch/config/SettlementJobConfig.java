package com.compay.batch.config;

import com.compay.batch.job.AggregationTasklet;
import com.compay.batch.job.ErpUploadTasklet;
import com.compay.batch.job.SettlementJobListener;
import lombok.RequiredArgsConstructor;
import org.springframework.batch.core.Job;
import org.springframework.batch.core.Step;
import org.springframework.batch.core.job.builder.JobBuilder;
import org.springframework.batch.core.repository.JobRepository;
import org.springframework.batch.core.step.builder.StepBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.transaction.PlatformTransactionManager;

import org.springframework.batch.core.launch.support.RunIdIncrementer;

@Configuration
@RequiredArgsConstructor
public class SettlementJobConfig {

    private final JobRepository jobRepository;
    private final PlatformTransactionManager transactionManager;
    private final SettlementJobListener settlementJobListener;
    private final Step settlementStep;
    private final AggregationTasklet aggregationTasklet;
    private final ErpUploadTasklet erpUploadTasklet;

    @Bean
    public Job settlementJob() {
        return new JobBuilder("settlementJob", jobRepository)
                .incrementer(new RunIdIncrementer())
                .listener(settlementJobListener)
                .start(settlementStep)
                .next(aggregationStep()) // Step 2: 집계 및 검증
                .next(erpUploadStep())    // Step 3: ERP 업로드
                .build();
    }

    @Bean
    public Step aggregationStep() {
        return new StepBuilder("aggregationStep", jobRepository)
                .tasklet(aggregationTasklet, transactionManager)
                .build();
    }

    @Bean
    public Step erpUploadStep() {
        return new StepBuilder("erpUploadStep", jobRepository)
                .tasklet(erpUploadTasklet, transactionManager)
                .build();
    }
}
