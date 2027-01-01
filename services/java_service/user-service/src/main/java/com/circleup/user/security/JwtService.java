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

    // Validate JWT
    public boolean isTokenValid(String token) {
        try {
            Claims claims = extractAllClaims(token);
            return claims.getExpiration() != null
                    && claims.getExpiration().getTime() > System.currentTimeMillis()
                    && claims.get("authUserId") != null;
        } catch (RuntimeException ex) {
            return false;
        }
    }
}