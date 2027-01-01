
package com.circleup.notification.controller;

import com.circleup.notification.dto.CreateNotificationRequest;
import com.circleup.notification.dto.NotificationResponse;
import com.circleup.notification.entity.Notification;
import com.circleup.notification.service.NotificationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/internal/notifications")
public class InternalNotificationController {

    private final NotificationService notificationService;

    public InternalNotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    @PostMapping
    public ResponseEntity<NotificationResponse> createNotification(
            @Valid @RequestBody CreateNotificationRequest request) {

        Notification notification = new Notification();

        notification.setRecipientUserId(request.getRecipientUserId());
        notification.setTitle(request.getTitle());
        notification.setMessage(request.getMessage());
        notification.setType(request.getType());
        notification.setDeduplicationKey(request.getDeduplicationKey());

        Optional<Notification> savedNotification =
                notificationService.createNotification(notification);

        // Notification skipped because the preference is disabled or it is a duplicate.
        if (savedNotification.isEmpty()) {
            return ResponseEntity.noContent().build();
        }

        Notification saved = savedNotification.get();

        NotificationResponse response = new NotificationResponse(
                saved.getId(),
                saved.getRecipientUserId(),
                saved.getTitle(),
                saved.getMessage(),
                saved.getType(),
                saved.isRead(),
                saved.getCreatedAt()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
