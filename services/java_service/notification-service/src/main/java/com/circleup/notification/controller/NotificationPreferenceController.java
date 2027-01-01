
package com.circleup.notification.controller;

import com.circleup.notification.dto.NotificationPreferenceRequest;
import com.circleup.notification.dto.NotificationPreferenceResponse;
import com.circleup.notification.service.NotificationPreferenceService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/notifications/preferences")
public class NotificationPreferenceController {

    private final NotificationPreferenceService preferenceService;

    public NotificationPreferenceController(
            NotificationPreferenceService preferenceService) {
        this.preferenceService = preferenceService;
    }

    @GetMapping
    public ResponseEntity<List<NotificationPreferenceResponse>> getPreferences(
            Authentication authentication) {

        Long userId = (Long) authentication.getPrincipal();

        return ResponseEntity.ok(
                preferenceService.getPreferences(userId)
        );
    }

    @PutMapping
    public ResponseEntity<NotificationPreferenceResponse> updatePreference(
            @Valid @RequestBody NotificationPreferenceRequest request,
            Authentication authentication) {

        Long userId = (Long) authentication.getPrincipal();

        return ResponseEntity.ok(
                preferenceService.updatePreference(userId, request)
        );
    }
}
