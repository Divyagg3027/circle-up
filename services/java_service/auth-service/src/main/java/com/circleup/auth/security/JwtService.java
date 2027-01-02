package com.circleup.auth.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.util.Date;

@Service
public class JwtService {

    private final SecretKey secretKey;

    public JwtService(@Value("${jwt.secret}") String secret) {
        byte[] keyBytes = Decoders.BASE64URL.decode(secret);
        this.secretKey = Keys.hmacShaKeyFor(keyBytes);
    }

    // Generate JWT Token
    public String generateToken(Long authUserId, String email, String role) {

        long currentTime = System.currentTimeMillis();

        return Jwts.builder()
                .subject(email)
                .claim("authUserId", authUserId)
                .claim("userId", authUserId)
                .claim("role", role)
                .issuedAt(new Date(currentTime))
                .expiration(new Date(currentTime + 86400000))
                .signWith(secretKey, Jwts.SIG.HS256)
                .compact();
    }

    // Extract email from JWT
    public String extractEmail(String token) {

        return Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token)
                .getPayload()
                .getSubject();
    }

    // Validate JWT Token, email and database user ID
    public boolean isTokenValid(String token, String email, Long authUserId) {

        try {
            Claims claims = Jwts.parser()
                    .verifyWith(secretKey)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();

            String tokenEmail = claims.getSubject();
            Long tokenAuthUserId = claims.get("authUserId", Long.class);
            Long tokenUserId = claims.get("userId", Long.class);
            String role = claims.get("role", String.class);

            return email != null
                    && authUserId != null
                    && email.equals(tokenEmail)
                    && authUserId.equals(tokenAuthUserId)
                    && tokenUserId != null
                    && tokenUserId.equals(tokenAuthUserId)
                    && role != null
                    && !role.isBlank();

        } catch (JwtException | IllegalArgumentException ex) {
            return false;
        }
    }
}