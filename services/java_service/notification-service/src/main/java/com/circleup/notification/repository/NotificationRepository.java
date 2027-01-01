
package com.circleup.notification.repository;

import com.circleup.notification.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {

    List<Notification> findByRecipientUserIdOrderByCreatedAtDesc(Long recipientUserId);

    List<Notification> findByRecipientUserIdAndIsReadFalseOrderByCreatedAtDesc(Long recipientUserId);

    boolean existsByRecipientUserIdAndDeduplicationKey(
            Long recipientUserId,
            String deduplicationKey
    );
}
