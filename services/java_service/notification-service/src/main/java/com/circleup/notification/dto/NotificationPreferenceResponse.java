
package com.circleup.notification.dto;

import com.circleup.notification.entity.NotificationType;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class NotificationPreferenceResponse {

    private Long userId;
    private NotificationType notificationType;
    private boolean enabled;
}
