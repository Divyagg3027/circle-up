
package com.circleup.auth.security;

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
            .signWith(secretKey,Jwts.SIG.HS256)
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

    // Validate JWT Token
    public boolean isTokenValid(String token, String email) {

        try {
            String tokenEmail = extractEmail(token);
            return email != null && tokenEmail.equals(email);

        } catch (JwtException | IllegalArgumentException ex) {
            return false;
        }
    }
}
