
package com.circleup.user.service;

import com.circleup.user.dto.CreateUserProfileRequest;
import com.circleup.user.dto.UpdateUserProfileRequest;
import com.circleup.user.dto.UserResponse;
import com.circleup.user.entity.User;
import com.circleup.user.repository.UserRepository;

import org.springframework.stereotype.Service;

import com.circleup.user.exception.DuplicateResourceException;
import com.circleup.user.exception.ResourceNotFoundException;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    // Create user profile
    public UserResponse createUser(
            Long authUserId,
            CreateUserProfileRequest request) {

        if (userRepository.findByAuthUserId(authUserId).isPresent()) {
            throw new DuplicateResourceException("User profile already exists");
        }

        if (userRepository.existsByUsername(request.getUsername())) {
            throw new DuplicateResourceException("Username already exists");
        }

        User user = new User();

        user.setAuthUserId(authUserId);
        user.setFullName(request.getFullName());
        user.setUsername(request.getUsername());
        user.setBio(request.getBio());
        user.setProfileImageUrl(request.getProfileImageUrl());

        User savedUser = userRepository.save(user);

        return convertToResponse(savedUser);
    }

    // Get current user's profile
    public UserResponse getMyProfile(Long authUserId) {
        User user = getUserByAuthUserId(authUserId);
        return convertToResponse(user);
    }

    // Update current user's profile
    public UserResponse updateMyProfile(
            Long authUserId,
            UpdateUserProfileRequest request) {

        User existingUser = getUserByAuthUserId(authUserId);

        boolean usernameBelongsToAnotherUser =
                userRepository.findByUsername(request.getUsername())
                        .filter(user -> !user.getAuthUserId().equals(authUserId))
                        .isPresent();

        if (usernameBelongsToAnotherUser) {
            throw new DuplicateResourceException("Username already exists");
        }

        existingUser.setFullName(request.getFullName());
        existingUser.setUsername(request.getUsername());
        existingUser.setBio(request.getBio());
        existingUser.setProfileImageUrl(request.getProfileImageUrl());

        User updatedUser = userRepository.save(existingUser);

        return convertToResponse(updatedUser);
    }

    // Delete current user's profile
    public void deleteMyProfile(Long authUserId) {
        User existingUser = getUserByAuthUserId(authUserId);
        userRepository.delete(existingUser);
    }

    // Find profile using Auth Service user ID
    private User getUserByAuthUserId(Long authUserId) {
        return userRepository.findByAuthUserId(authUserId)
                .orElseThrow(() ->
                        new ResourceNotFoundException("User profile not found"));
    }

    // Convert database entity into API response
    private UserResponse convertToResponse(User user) {
        return new UserResponse(
                user.getId(),
                user.getFullName(),
                user.getUsername(),
                user.getBio(),
                user.getProfileImageUrl()
        );
    }

    // Check username availability
    public boolean isUsernameAvailable(String username) {
        return !userRepository.existsByUsername(username);
    }

}
