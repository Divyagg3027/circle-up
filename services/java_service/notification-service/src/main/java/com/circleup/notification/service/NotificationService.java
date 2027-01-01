
package com.circleup.notification.service;

import com.circleup.notification.entity.Notification;
import com.circleup.notification.entity.NotificationPreference;
import com.circleup.notification.repository.NotificationRepository;
import com.circleup.notification.repository.NotificationPreferenceRepository;
import com.circleup.notification.exception.NotificationNotFoundException;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;
    private final NotificationPreferenceRepository preferenceRepository;

    public NotificationService(
            NotificationRepository notificationRepository,
            NotificationPreferenceRepository preferenceRepository) {

        this.notificationRepository = notificationRepository;
        this.preferenceRepository = preferenceRepository;
    }

    public Optional<Notification> createNotification(Notification notification) {

        // Check the user's notification preference.
        NotificationPreference preference =
                preferenceRepository
                        .findByUserIdAndNotificationType(
                                notification.getRecipientUserId(),
                                notification.getType())
                        .orElse(null);

        // Skip if the user disabled this category.
        if (preference != null && !preference.isEnabled()) {
            return Optional.empty();
        }

        // Check for duplicate notifications.
        String key = notification.getDeduplicationKey();

        if (key != null && !key.isBlank()) {

            boolean alreadyExists =
                    notificationRepository
                            .existsByRecipientUserIdAndDeduplicationKey(
                                    notification.getRecipientUserId(),
                                    key
                            );

            if (alreadyExists) {
                return Optional.empty();
            }
        }

        return Optional.of(notificationRepository.save(notification));
    }

    public List<Notification> getUserNotifications(Long recipientUserId) {
        return notificationRepository
                .findByRecipientUserIdOrderByCreatedAtDesc(recipientUserId);
    }

    public List<Notification> getUnreadNotifications(Long recipientUserId) {
        return notificationRepository
                .findByRecipientUserIdAndIsReadFalseOrderByCreatedAtDesc(recipientUserId);
    }

    public Notification markAsRead(Long notificationId, Long recipientUserId) {

        Notification notification = notificationRepository.findById(notificationId)
                .filter(n -> n.getRecipientUserId().equals(recipientUserId))
                .orElseThrow(() ->
                        new NotificationNotFoundException("Notification not found"));

        notification.setRead(true);

        return notificationRepository.save(notification);
    }

    public void deleteNotification(Long notificationId, Long recipientUserId) {

        Notification notification = notificationRepository.findById(notificationId)
                .filter(n -> n.getRecipientUserId().equals(recipientUserId))
                .orElseThrow(() ->
                        new NotificationNotFoundException("Notification not found"));

        notificationRepository.delete(notification);
    }
}
