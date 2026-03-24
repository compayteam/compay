package com.compay.batch;

import com.compay.batch.lib.S3Uploader;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.ListObjectsV2Request;

import java.lang.reflect.Field;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class ConnectionVerifyTest {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private S3Uploader s3Uploader;

    @Test
    @DisplayName("RDS(PostgreSQL) 연결 확인")
    void verifyRdsConnection() {
        Integer result = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
        assertThat(result).isEqualTo(1);
        System.out.println(">>>> RDS Connection Successful!");
    }

    @Test
    @DisplayName("S3 버켓 접근 확인")
    void verifyS3Connection() throws Exception {
        // S3Uploader 내부의 s3Client에 직접 접근하여 확인 (리플렉션 사용)
        Field clientField = S3Uploader.class.getDeclaredField("s3Client");
        clientField.setAccessible(true);
        S3Client s3Client = (S3Client) clientField.get(s3Uploader);

        Field bucketField = S3Uploader.class.getDeclaredField("bucket");
        bucketField.setAccessible(true);
        String bucketName = (String) bucketField.get(s3Uploader);

        // 버킷 리스트 조회 시도 (권한 확인)
        s3Client.listObjectsV2(ListObjectsV2Request.builder().bucket(bucketName).maxKeys(1).build());
        System.out.println(">>>> S3 Bucket (" + bucketName + ") Connection Successful!");
    }
}
