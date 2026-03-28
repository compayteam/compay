package com.b108.compay.global.security;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Component
@RequiredArgsConstructor
public class JwtProvider {

    @Value("${jwt.secret:compay_secret_key_at_least_32_chars_long_!@#}")
    private String salt;

    @Value("${jwt.access-expiration:3600000}") // 1 hour
    private long accessExpirationTime;

    @Value("${jwt.refresh-expiration:1209600000}") // 14 days
    private long refreshExpirationTime;

    private SecretKey secretKey;

    @PostConstruct
    protected void init() {
        secretKey = Keys.hmacShaKeyFor(salt.getBytes(StandardCharsets.UTF_8));
    }

    public String createAccessToken(Long employeeId, String role) {
        return createToken(employeeId, role, accessExpirationTime);
    }

    public String createRefreshToken(Long employeeId, String role) {
        return createToken(employeeId, role, refreshExpirationTime);
    }

    private String createToken(Long employeeId, String role, long expiration) {
        Date now = new Date();
        return Jwts.builder()
                .subject(String.valueOf(employeeId))
                .claim("role", role)
                .issuedAt(now)
                .expiration(new Date(now.getTime() + expiration))
                .signWith(secretKey)
                .compact();
    }

    public boolean validateToken(String token) {
        try {
            Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token);
            return true;
        } catch (Exception e) {
            return false;
        }
    }

    public Long getEmployeeId(String token) {
        return Long.parseLong(Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject());
    }
}
