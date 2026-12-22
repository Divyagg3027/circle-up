package com.circleup.auth.dto;

public class AuthResponse {

    private String message;
    private String token;
    private String username;
    private String email;

    public AuthResponse() {
    }

    public AuthResponse(String message, String token, String username, String email) {
        this.message = message;
        this.token = token;
        this.username = username;
        this.email = email;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}