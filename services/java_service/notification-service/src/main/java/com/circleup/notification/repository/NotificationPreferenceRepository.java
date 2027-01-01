
package com.circleup.notification.repository;

import com.circleup.notification.entity.NotificationPreference;
import com.circleup.notification.entity.NotificationType;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface NotificationPreferenceRepository
        extends JpaRepository<NotificationPreference, Long> {

    List<NotificationPreference> findByUserId(Long userId);

    Optional<NotificationPreference> findByUserIdAndNotificationType(
            Long userId,
            NotificationType notificationType
    );
}
