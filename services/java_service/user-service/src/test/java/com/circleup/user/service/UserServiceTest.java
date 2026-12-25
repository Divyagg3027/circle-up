
package com.circleup.user.service;

import com.circleup.user.dto.CreateUserProfileRequest;
import com.circleup.user.dto.UpdateUserProfileRequest;
import com.circleup.user.entity.User;
import com.circleup.user.repository.UserRepository;
import com.circleup.user.exception.DuplicateResourceException;
import com.circleup.user.exception.ResourceNotFoundException;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Test
    void createUserSuccessfully() {

        CreateUserProfileRequest request = new CreateUserProfileRequest();
        request.setFullName("Divya");
        request.setUsername("divya123");
        request.setBio("Hello CircleUp");
        request.setProfileImageUrl("https://example.com/profile.jpg");

        when(userRepository.findByAuthUserId(1L))
                .thenReturn(Optional.empty());

        when(userRepository.existsByUsername("divya123"))
                .thenReturn(false);

        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var response = userService.createUser(1L, request);

        assertEquals("Divya", response.getFullName());
        assertEquals("divya123", response.getUsername());

        verify(userRepository).save(any(User.class));
    }

    @Test
    void createUserWithExistingAuthUserId() {

        CreateUserProfileRequest request = new CreateUserProfileRequest();
        request.setFullName("Divya");
        request.setUsername("divya123");

        when(userRepository.findByAuthUserId(1L))
                .thenReturn(Optional.of(new User()));

        assertThrows(DuplicateResourceException.class,
                () -> userService.createUser(1L, request));

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void getMyProfileSuccessfully() {

        User user = new User();
        user.setId(1L);
        user.setAuthUserId(1L);
        user.setFullName("Divya");
        user.setUsername("divya123");

        when(userRepository.findByAuthUserId(1L))
                .thenReturn(Optional.of(user));

        var response = userService.getMyProfile(1L);

        assertEquals("Divya", response.getFullName());
        assertEquals("divya123", response.getUsername());
    }

    @Test
    void getMyProfileWhenNotFound() {

        when(userRepository.findByAuthUserId(1L))
                .thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class,
                () -> userService.getMyProfile(1L));
    }

    @Test
    void updateMyProfileSuccessfully() {

        User user = new User();
        user.setId(1L);
        user.setAuthUserId(1L);
        user.setFullName("Divya");
        user.setUsername("divya123");

        UpdateUserProfileRequest request = new UpdateUserProfileRequest();
        request.setFullName("Divya Updated");
        request.setUsername("divya_updated");
        request.setBio("Updated CircleUp profile");
        request.setProfileImageUrl("https://example.com/updated.jpg");

        when(userRepository.findByAuthUserId(1L))
                .thenReturn(Optional.of(user));

        when(userRepository.findByUsername("divya_updated"))
                .thenReturn(Optional.empty());

        when(userRepository.save(any(User.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        var response = userService.updateMyProfile(1L, request);

        assertEquals("Divya Updated", response.getFullName());
        assertEquals("divya_updated", response.getUsername());
        assertEquals("Updated CircleUp profile", response.getBio());

        verify(userRepository).save(user);
    }

    @Test
    void deleteMyProfileSuccessfully() {

        User user = new User();
        user.setId(1L);
        user.setAuthUserId(1L);
        user.setFullName("Divya");
        user.setUsername("divya123");

        when(userRepository.findByAuthUserId(1L))
                .thenReturn(Optional.of(user));

        userService.deleteMyProfile(1L);

        verify(userRepository).delete(user);
    }

    @Test
    void createUserWithExistingUsername() {

        CreateUserProfileRequest request = new CreateUserProfileRequest();
        request.setFullName("Divya");
        request.setUsername("divya123");

        when(userRepository.findByAuthUserId(2L))
                .thenReturn(Optional.empty());

        when(userRepository.existsByUsername("divya123"))
                .thenReturn(true);

        assertThrows(DuplicateResourceException.class,
                () -> userService.createUser(2L, request));

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void updateMyProfileWithExistingUsername() {

        User existingUser = new User();
        existingUser.setId(1L);
        existingUser.setAuthUserId(1L);
        existingUser.setFullName("Divya");
        existingUser.setUsername("divya123");

        User anotherUser = new User();
        anotherUser.setId(2L);
        anotherUser.setAuthUserId(2L);
        anotherUser.setUsername("arun123");

        UpdateUserProfileRequest request = new UpdateUserProfileRequest();
        request.setFullName("Divya Updated");
        request.setUsername("arun123");

        when(userRepository.findByAuthUserId(1L))
                .thenReturn(Optional.of(existingUser));

        when(userRepository.findByUsername("arun123"))
                .thenReturn(Optional.of(anotherUser));

        assertThrows(DuplicateResourceException.class,
                () -> userService.updateMyProfile(1L, request));

        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void checkUsernameAvailability() {

        when(userRepository.existsByUsername("newuser"))
                .thenReturn(false);

        when(userRepository.existsByUsername("divya123"))
                .thenReturn(true);

        assertTrue(userService.isUsernameAvailable("newuser"));

        assertFalse(userService.isUsernameAvailable("divya123"));
    }
}
