
package com.circleup.user.controller;

import com.circleup.user.dto.CreateUserProfileRequest;
import com.circleup.user.dto.UpdateUserProfileRequest;
import com.circleup.user.dto.UserResponse;
import com.circleup.user.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Get Auth Service user ID from verified JWT
    private Long getAuthenticatedUserId() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        Object details = authentication.getDetails();

        if (!(details instanceof Number)) {
            throw new IllegalStateException(
                    "Authenticated user ID is missing");
        }

        return ((Number) details).longValue();
    }

    // Create user profile
    @PostMapping("/me")
    public ResponseEntity<UserResponse> createUser(
            @Valid @RequestBody CreateUserProfileRequest request) {

        Long authUserId = getAuthenticatedUserId();

        return ResponseEntity.ok(
                userService.createUser(authUserId, request));
    }

    // Get my profile
    @GetMapping("/me")
    public ResponseEntity<UserResponse> getMyProfile() {

        Long authUserId = getAuthenticatedUserId();

        return ResponseEntity.ok(
                userService.getMyProfile(authUserId));
    }

    // Update my profile
    @PutMapping("/me")
    public ResponseEntity<UserResponse> updateMyProfile(
            @Valid @RequestBody UpdateUserProfileRequest request) {

        Long authUserId = getAuthenticatedUserId();

        return ResponseEntity.ok(
                userService.updateMyProfile(authUserId, request));
    }

    // Delete my profile
    @DeleteMapping("/me")
    public ResponseEntity<String> deleteMyProfile() {

        Long authUserId = getAuthenticatedUserId();

        userService.deleteMyProfile(authUserId);

        return ResponseEntity.ok(
                "User profile deleted successfully");
    }
}
