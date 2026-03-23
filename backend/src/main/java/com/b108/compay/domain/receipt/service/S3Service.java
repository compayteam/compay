package com.b108.compay.domain.receipt.service;

import com.b108.compay.domain.receipt.dto.PresignedUrlResponseDto;
import com.b108.compay.global.config.S3Config;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.services.s3.presigner.S3Presigner;
import software.amazon.awssdk.services.s3.presigner.model.PresignedPutObjectRequest;
import software.amazon.awssdk.services.s3.presigner.model.PresignedGetObjectRequest;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;

import java.net.URL;

import java.time.Duration;
import java.time.LocalDate;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class S3Service {

    private final S3Presigner s3Presigner;
    private final S3Config s3Config;

    public PresignedUrlResponseDto generatePresignedUrl(Long requestId, String extension) {
        String sanitizedExt = extension.replaceAll("[^a-zA-Z0-9]", "").toLowerCase();
        String objectKey = String.format("receipts/%s/%d/%s.%s",
                LocalDate.now(),
                requestId,
                UUID.randomUUID(),
                sanitizedExt);

        String bucket = s3Config.getS3().getBucket();
        long expirationSeconds = s3Config.getS3().getPresignedUrlExpiration();

        PutObjectRequest putObjectRequest = PutObjectRequest.builder()
                .bucket(bucket)
                .key(objectKey)
                .contentType("image/" + sanitizedExt)
                .build();

        PresignedPutObjectRequest presignedRequest = s3Presigner.presignPutObject(r ->
                r.signatureDuration(Duration.ofSeconds(expirationSeconds))
                 .putObjectRequest(putObjectRequest));

        String presignedUrl = presignedRequest.url().toString();
        String imageUrl = String.format("https://%s.s3.%s.amazonaws.com/%s",
                bucket, s3Config.getRegion(), objectKey);

        return PresignedUrlResponseDto.builder()
                .presignedUrl(presignedUrl)
                .imageUrl(imageUrl)
                .build();
    }
    public String generateGetPresignedUrl(String imageUrl) {
        try {
            // 전체 URL에서 object key 파싱 (https://bucket.s3.region.amazonaws.com/{objectKey})
            String objectKey = new URL(imageUrl).getPath().substring(1);
            String bucket = s3Config.getS3().getBucket();
            long expirationSeconds = s3Config.getS3().getPresignedUrlExpiration();

            GetObjectRequest getObjectRequest = GetObjectRequest.builder()
                    .bucket(bucket)
                    .key(objectKey)
                    .build();

            PresignedGetObjectRequest presignedRequest = s3Presigner.presignGetObject(r ->
                    r.signatureDuration(Duration.ofSeconds(expirationSeconds))
                     .getObjectRequest(getObjectRequest));

            return presignedRequest.url().toString();
        } catch (Exception e) {
            throw new IllegalArgumentException("유효하지 않은 이미지 URL입니다: " + imageUrl, e);
        }
    }
}
