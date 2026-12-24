package com.circleup.user.dto;

public class UserResponse {

    private Long id;
    private String fullName;
    private String username;
    private String bio;
    private String profileImageUrl;

    public UserResponse() {
    }

    public UserResponse(
            Long id,
            String fullName,
            String username,
            String bio,
            String profileImageUrl) {

        this.id = id;
        this.fullName = fullName;
        this.username = username;
        this.bio = bio;
        this.profileImageUrl = profileImageUrl;
    }

    public Long getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getUsername() {
        return username;
    }

    public String getBio() {
        return bio;
    }

    public String getProfileImageUrl() {
        return profileImageUrl;
    }
}