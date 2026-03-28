package com.compay.batch.job;

import com.compay.batch.domain.SettlementResult;
import com.compay.batch.domain.Transaction;
import com.compay.batch.domain.TransactionStatus;
import com.compay.batch.lib.S3Uploader;
import com.compay.batch.repository.SettlementResultRepository;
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

    private final SettlementResultRepository settlementResultRepository;
    private final S3Uploader s3Uploader;

    @Override
    public RepeatStatus execute(StepContribution contribution, ChunkContext chunkContext) throws Exception {
        // JobParameters에서 targetDate 가져오기
        Map<String, Object> jobParameters = chunkContext.getStepContext().getJobParameters();
        String targetDateStr = (String) jobParameters.get("targetDate");
        LocalDate targetDate = (targetDateStr != null) ? 
                LocalDate.parse(targetDateStr, DateTimeFormatter.ISO_DATE) : LocalDate.now().minusDays(1);

        log.info(">>>> Starting ERP File Generation and S3 Upload for Date: {}", targetDate);

        LocalDateTime startOfDay = targetDate.atStartOfDay();
        LocalDateTime endOfDay = targetDate.atTime(LocalTime.MAX);

        log.info(">>>> ERP Upload: Looking for results between {} and {}", startOfDay, endOfDay);
        
        // 1. 해당 날짜에 승인된(ApprovedAt) 거래들의 정산 결과 조회
        Page<SettlementResult> page = settlementResultRepository.findByStatusInAndTransactionApprovedAtBetween(
                Arrays.asList(TransactionStatus.SETTLED, TransactionStatus.SETTLED_VIOLATION),
                startOfDay,
                endOfDay,
                PageRequest.of(0, 10000)
        );
        List<SettlementResult> results = page.getContent();

        // 결과가 없어도 빈 파일 업로드를 위해 처리를 계속함
        log.info(">>>> Found {} settlement results for ERP upload.", results.size());

        // 2. 파일 분리 생성 및 업로드
        processAndUpload(results, TransactionStatus.SETTLED, "normal", targetDate);
        processAndUpload(results, TransactionStatus.SETTLED_VIOLATION, "violation", targetDate);

        return RepeatStatus.FINISHED;
    }

    private void processAndUpload(List<SettlementResult> results, TransactionStatus filterStatus, String prefix, LocalDate targetDate) throws Exception {
        // 필터링 (개인 결제 제외)
        List<SettlementResult> filtered = results.stream()
                .filter(sr -> sr.getStatus() == filterStatus)
                .filter(sr -> !Boolean.TRUE.equals(sr.getTransaction().getIsPersonal()))
                .toList();

        String fileName = String.format("erp_%s_%s.csv", prefix, targetDate);
        File tempFile = new File(System.getProperty("java.io.tmpdir"), fileName);

        try (OutputStreamWriter writer = new OutputStreamWriter(new FileOutputStream(tempFile), StandardCharsets.UTF_8)) {
            // 쓰전에 UTF-8 BOM(Byte Order Mark)을 추가하여 엑셀에서 한글이 깨지지 않게 합니다.
            writer.write('\ufeff');
            writer.append("TransactionID,RequestID,EmployeeName,Department,Amount,ApprovedAt,Status,ViolationReason\n");
            
            for (SettlementResult sr : filtered) {
                Transaction t = sr.getTransaction();
                writer.append(String.format("%d,%d,%s,%s,%d,%s,%s,%s\n",
                        t.getId(),
                        t.getRequest().getId(),
                        t.getRequest().getEmployee().getName(),
                        t.getRequest().getEmployee().getDepartment().getName(),
                        t.getAmount(),
                        t.getApprovedAt().toString(),
                        sr.getStatus().name(),
                        sr.getViolationReason() != null ? sr.getViolationReason() : ""
                ));
            }
        }

        String s3Path = String.format("erp-trans/%d/%02d/%s/%s", 
                targetDate.getYear(), targetDate.getMonthValue(), prefix, fileName);
        s3Uploader.uploadFile(tempFile, s3Path);
        log.info(">>>> Uploaded {} to S3 path: {}", fileName, s3Path);

        if (tempFile.exists()) {
            tempFile.delete();
        }
    }
}
