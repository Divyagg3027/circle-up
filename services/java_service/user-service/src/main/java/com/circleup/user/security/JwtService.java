package com.circleup.user.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;

@Service
public class JwtService {

    private final SecretKey secretKey;

    public JwtService(@Value("${jwt.secret}") String secret) {
        byte[] keyBytes = Decoders.BASE64URL.decode(secret);
        this.secretKey = Keys.hmacShaKeyFor(keyBytes);
    }

    // Extract all claims from JWT
    public Claims extractAllClaims(String token) {
        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload();
    }

    // Extract Auth Service user ID
    public Long extractAuthUserId(String token) {
        return extractAllClaims(token).get("authUserId", Long.class);
    }

    // Extract user role
    public String extractRole(String token) {
        return extractAllClaims(token).get("role", String.class);
    }

    // Extract email
    public String extractEmail(String token) {
        return extractAllClaims(token).getSubject();
    }

    // Validate JWT signature, expiry and user ID claims
    public boolean isTokenValid(String token) {
        try {
            Claims claims = extractAllClaims(token);

            Long authUserId = claims.get("authUserId", Long.class);
            Long userId = claims.get("userId", Long.class);
            String email = claims.getSubject();
            String role = claims.get("role", String.class);

            return claims.getExpiration() != null
                    && claims.getExpiration().getTime() > System.currentTimeMillis()
                    && authUserId != null
                    && authUserId > 0
                    && userId != null
                    && userId.equals(authUserId)
                    && email != null
                    && !email.isBlank()
                    && role != null
                    && !role.isBlank();

        } catch (RuntimeException ex) {
            return false;
        }
    }
}