package com.circleup.notification.service;

import com.circleup.notification.entity.Notification;
import com.circleup.notification.exception.NotificationNotFoundException;
import com.circleup.notification.repository.NotificationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NotificationService {

    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public Notification createNotification(Notification notification) {
        return notificationRepository.save(notification);
    }

    public List<Notification> getUserNotifications(Long recipientUserId) {
        return notificationRepository.findByRecipientUserIdOrderByCreatedAtDesc(recipientUserId);
    }

    public List<Notification> getUnreadNotifications(Long recipientUserId) {
        return notificationRepository.findByRecipientUserIdAndIsReadFalseOrderByCreatedAtDesc(recipientUserId);
    }

    public Notification markAsRead(Long notificationId, Long recipientUserId) {
        Notification notification = notificationRepository.findById(notificationId)
                .filter(n -> n.getRecipientUserId().equals(recipientUserId))
                .orElseThrow(() -> new NotificationNotFoundException("Notification not found"));

        notification.setRead(true);
        return notificationRepository.save(notification);
    }

    public void deleteNotification(Long notificationId, Long recipientUserId) {
        Notification notification = notificationRepository.findById(notificationId)
                .filter(n -> n.getRecipientUserId().equals(recipientUserId))
                .orElseThrow(() -> new NotificationNotFoundException("Notification not found"));

        notificationRepository.delete(notification);
    }
}
