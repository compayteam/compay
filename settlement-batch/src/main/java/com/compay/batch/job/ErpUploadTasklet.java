package com.compay.batch.job;

import com.compay.batch.domain.Transaction;
import com.compay.batch.domain.TransactionStatus;
import com.compay.batch.lib.S3Uploader;
import com.compay.batch.repository.TransactionRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.batch.core.StepContribution;
import org.springframework.batch.core.scope.context.ChunkContext;
import org.springframework.batch.core.step.tasklet.Tasklet;
import org.springframework.batch.repeat.RepeatStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Component;

import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStreamWriter;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

@Slf4j
@Component
@RequiredArgsConstructor
public class ErpUploadTasklet implements Tasklet {

    private final TransactionRepository transactionRepository;
    private final S3Uploader s3Uploader;

    @Override
    public RepeatStatus execute(StepContribution contribution, ChunkContext chunkContext) throws Exception {
        // JobParameters에서 targetDate 가져오기
        Map<String, Object> jobParameters = chunkContext.getStepContext().getJobParameters();
        String targetDateStr = (String) jobParameters.get("targetDate");
        LocalDate targetDate = (targetDateStr != null) ? 
                LocalDate.parse(targetDateStr, DateTimeFormatter.ISO_DATE) : LocalDate.now();

        log.info(">>>> Starting ERP File Generation and S3 Upload for Date: {}", targetDate);

        LocalDateTime startOfDay = targetDate.atStartOfDay();
        LocalDateTime endOfDay = targetDate.atTime(LocalTime.MAX);

        // 1. SETTLED 및 SETTLED_VIOLATION 상태인 트랜잭션 조회
        Page<Transaction> page = transactionRepository.findByStatusInAndApprovedAtBetween(
                Arrays.asList(TransactionStatus.SETTLED, TransactionStatus.SETTLED_VIOLATION),
                startOfDay,
                endOfDay,
                PageRequest.of(0, 10000)
        );
        List<Transaction> transactions = page.getContent();

        if (transactions.isEmpty()) {
            log.info(">>>> No transactions to upload for {}. Skipping...", targetDate);
            return RepeatStatus.FINISHED;
        }

        // 2. 파일 분리 생성 및 업로드
        processAndUpload(transactions, TransactionStatus.SETTLED, "normal", targetDate);
        processAndUpload(transactions, TransactionStatus.SETTLED_VIOLATION, "violation", targetDate);

        return RepeatStatus.FINISHED;
    }

    private void processAndUpload(List<Transaction> transactions, TransactionStatus filterStatus, String prefix, LocalDate targetDate) throws Exception {
        List<Transaction> filtered = transactions.stream()
                .filter(t -> t.getStatus() == filterStatus)
                .filter(t -> !Boolean.TRUE.equals(t.getIsPersonal())) // 개인 결제 건은 ERP 전송에서 제외
                .toList();

        if (filtered.isEmpty()) {
            return;
        }

        String fileName = String.format("erp_%s_%s.csv", prefix, targetDate);
        File tempFile = new File(System.getProperty("java.io.tmpdir"), fileName);

        try (OutputStreamWriter writer = new OutputStreamWriter(new FileOutputStream(tempFile), StandardCharsets.UTF_8)) {
            // 쓰기 전에 UTF-8 BOM(Byte Order Mark)을 추가하여 엑셀에서 한글이 깨지지 않게 합니다.
            writer.write('\ufeff');
            writer.append("TransactionID,RequestID,EmployeeName,Department,Amount,ApprovedAt,Status\n");
            for (Transaction t : filtered) {
                writer.append(String.format("%d,%d,%s,%s,%d,%s,%s\n",
                        t.getId(),
                        t.getRequest().getId(),
                        t.getRequest().getEmployee().getName(),
                        t.getRequest().getEmployee().getDepartment().getName(),
                        t.getAmount(),
                        t.getApprovedAt().toString(),
                        t.getStatus().name()
                ));
            }
        }

        String s3Path = String.format("erp-trans/%d/%02d/%s/%s", 
                targetDate.getYear(), targetDate.getMonthValue(), prefix, fileName);
        s3Uploader.uploadFile(tempFile, s3Path);

        if (tempFile.exists()) {
            tempFile.delete();
        }
    }
}
