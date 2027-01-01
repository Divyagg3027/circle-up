
package com.circleup.notification.dto;

import com.circleup.notification.entity.NotificationType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import lombok.Getter;
import lombok.Setter;

import jakarta.validation.constraints.Pattern;

@Getter
@Setter
public class CreateNotificationRequest {

    @NotNull(message = "Recipient user ID is required")
    private Long recipientUserId;

    @NotBlank(message = "Title is required")
    @Size(max = 255, message = "Title cannot exceed 255 characters")
    private String title;

    @NotBlank(message = "Message is required")
    @Size(max = 1000, message = "Message cannot exceed 1000 characters")
    private String message;

    @NotNull(message = "Notification type is required")
    private NotificationType type;

    @Pattern(
        regexp = ".*\\S.*",
        message = "Deduplication key cannot be blank"
    )
    @Size(max = 150, message = "Deduplication key cannot exceed 150 characters")
    private String deduplicationKey;
}
