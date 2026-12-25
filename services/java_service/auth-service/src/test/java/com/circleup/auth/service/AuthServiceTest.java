
package com.circleup.auth.service;

import com.circleup.auth.dto.AuthResponse;
import com.circleup.auth.dto.LoginRequest;
import com.circleup.auth.entity.User;
import com.circleup.auth.repository.UserRepository;
import com.circleup.auth.security.JwtService;
import com.circleup.auth.service.AuthService;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

import com.circleup.auth.exception.EmailAlreadyExistsException;
import com.circleup.auth.exception.InvalidCredentialsException;
import static org.junit.jupiter.api.Assertions.assertThrows;

import com.circleup.auth.dto.RegisterRequest;
import static org.mockito.Mockito.verify;

import com.circleup.auth.exception.UsernameAlreadyExistsException;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthService authService;

    @Test
    void loginUserSuccessfully() {

        // Arrange: Prepare test data

        User user = new User();
        user.setId(1L);
        user.setUsername("divya");
        user.setEmail("divya@example.com");
        user.setPassword("encodedPassword");
        user.setRole("USER");

        LoginRequest request = new LoginRequest();
        request.setEmail("divya@example.com");
        request.setPassword("password123");

        when(userRepository.findByEmail("divya@example.com"))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches("password123", "encodedPassword"))
                .thenReturn(true);

        when(jwtService.generateToken(1L, "divya@example.com", "USER"))
                .thenReturn("test-jwt-token");

        // Act: Execute the method

        AuthResponse response = authService.loginUser(request);

        // Assert: Check the result

        assertEquals("Login successful", response.getMessage());
        assertEquals("divya", response.getUsername());
        assertEquals("divya@example.com", response.getEmail());
        assertEquals("test-jwt-token", response.getToken());
    }
    @Test
    void loginUserWithWrongPassword() {

        User user = new User();
        user.setEmail("divya@example.com");
        user.setPassword("encodedPassword");

        LoginRequest request = new LoginRequest();
        request.setEmail("divya@example.com");
        request.setPassword("wrongPassword");

        when(userRepository.findByEmail("divya@example.com"))
                .thenReturn(Optional.of(user));

        when(passwordEncoder.matches("wrongPassword", "encodedPassword"))
                .thenReturn(false);

        assertThrows(
                InvalidCredentialsException.class,
                () -> authService.loginUser(request)
        );
    }
    @Test
    void registerUserSuccessfully() {

        // Arrange

        RegisterRequest request = new RegisterRequest();
        request.setUsername("divya");
        request.setEmail("divya@example.com");
        request.setPassword("password123");

        when(userRepository.existsByEmail("divya@example.com"))
                .thenReturn(false);

        when(userRepository.existsByUsername("divya"))
                .thenReturn(false);

        when(passwordEncoder.encode("password123"))
                .thenReturn("encodedPassword");

        when(userRepository.save(org.mockito.ArgumentMatchers.any(User.class)))
                .thenAnswer(invocation -> {
                        User savedUser = invocation.getArgument(0);
                        savedUser.setId(1L);
                        return savedUser;
                });

        when(jwtService.generateToken(1L, "divya@example.com", "USER"))
                .thenReturn("test-jwt-token");

        // Act

        AuthResponse response = authService.registerUser(request);

        // Assert

        assertEquals("Registration successful", response.getMessage());
        assertEquals("divya", response.getUsername());
        assertEquals("divya@example.com", response.getEmail());
        assertEquals("test-jwt-token", response.getToken());

        verify(userRepository).save(org.mockito.ArgumentMatchers.any(User.class));
    }
    @Test
    void registerUserWithExistingEmail() {

        RegisterRequest request = new RegisterRequest();
        request.setUsername("divya");
        request.setEmail("divya@example.com");
        request.setPassword("password123");

        when(userRepository.existsByEmail("divya@example.com"))
                .thenReturn(true);

        assertThrows(
                EmailAlreadyExistsException.class,
                () -> authService.registerUser(request)
        );
    }
    @Test
    void registerUserWithExistingUsername() {

        RegisterRequest request = new RegisterRequest();
        request.setUsername("divya");
        request.setEmail("newemail@example.com");
        request.setPassword("password123");

        when(userRepository.existsByEmail("newemail@example.com"))
                .thenReturn(false);

        when(userRepository.existsByUsername("divya"))
                .thenReturn(true);

        assertThrows(
                UsernameAlreadyExistsException.class,
                () -> authService.registerUser(request)
        );
    }
    @Test
    void loginUserWithUnknownEmail() {

        LoginRequest request = new LoginRequest();
        request.setEmail("unknown@example.com");
        request.setPassword("password123");

        when(userRepository.findByEmail("unknown@example.com"))
                .thenReturn(Optional.empty());

        assertThrows(
                InvalidCredentialsException.class,
                () -> authService.loginUser(request)
        );
    }
}
