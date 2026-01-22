package com.ticketBooking.security;

import java.util.Date;
import java.util.Map;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.ticketBooking.entities.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;

@Component
public class JwtUtils {

    @Value("${jwt.secret.key}")
    private String secretKey;

    @Value("${jwt.expiration}")
    private long expTime;

    private static SecretKey key;

    @PostConstruct
    public void myInit() {
        System.out.println("in init - ");
        System.out.println(expTime);
        System.out.println(secretKey);

        // Create HMAC SHA key for signing + validation
        key = Keys.hmacShaKeyFor(secretKey.getBytes());
    }

    // Generate JWT
    public String generateToken(Object principal) {

        User userDetail = (User) principal;
        Date issuedAt = new Date();
        Date expiryDate = new Date(issuedAt.getTime() + expTime);

        return Jwts.builder()
                .subject(userDetail.getEmail())
                .issuedAt(issuedAt)
                .expiration(expiryDate)
                .claims(Map.of(
                        "user_id", userDetail.getId(),
                        "role", userDetail.getRole().name()
                ))
                .signWith(key)
                .compact();
    }

    
    public Claims validateToken(String jwt) {
        return Jwts.parser()
                .verifyWith(key)
                .build()
                .parseSignedClaims(jwt)
                .getPayload();
    }
}
