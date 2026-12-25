package com.circleup.notification.controller;

import com.circleup.notification.dto.CreateNotificationRequest;
import com.circleup.notification.dto.NotificationResponse;
import com.circleup.notification.entity.Notification;
import com.circleup.notification.service.NotificationService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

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

        Notification savedNotification =
                notificationService.createNotification(notification);

        NotificationResponse response = new NotificationResponse(
                savedNotification.getId(),
                savedNotification.getRecipientUserId(),
                savedNotification.getTitle(),
                savedNotification.getMessage(),
                savedNotification.getType(),
                savedNotification.isRead(),
                savedNotification.getCreatedAt()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}