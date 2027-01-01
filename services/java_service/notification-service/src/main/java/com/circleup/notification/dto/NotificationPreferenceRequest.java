
package com.circleup.notification.dto;

import com.circleup.notification.entity.NotificationType;
import jakarta.validation.constraints.NotNull;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NotificationPreferenceRequest {

    @NotNull(message = "Notification type is required")
    private NotificationType notificationType;

    @NotNull(message = "Enabled status is required")
    private Boolean enabled;
}
