
package com.circleup.notification.service;

import com.circleup.notification.entity.Notification;
import com.circleup.notification.entity.NotificationPreference;
import com.circleup.notification.entity.NotificationType;
import com.circleup.notification.exception.NotificationNotFoundException;
import com.circleup.notification.repository.NotificationRepository;
import com.circleup.notification.repository.NotificationPreferenceRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class NotificationServiceTest {

    @Mock
    private NotificationRepository notificationRepository;

    @Mock
    private NotificationPreferenceRepository preferenceRepository;

    @InjectMocks
    private NotificationService notificationService;

    private Notification notification;

    @BeforeEach
    void setUp() {
        notification = new Notification();
        notification.setId(1L);
        notification.setRecipientUserId(4L);
        notification.setTitle("Test Notification");
        notification.setMessage("Testing notification service");
        notification.setType(NotificationType.GROUP);
        notification.setRead(false);
    }

    @Test
    void createNotificationWhenPreferenceEnabledTest() {

        NotificationPreference preference = new NotificationPreference();
        preference.setUserId(4L);
        preference.setNotificationType(NotificationType.GROUP);
        preference.setEnabled(true);

        when(preferenceRepository.findByUserIdAndNotificationType(
                4L, NotificationType.GROUP))
                .thenReturn(Optional.of(preference));

        when(notificationRepository.save(notification))
                .thenReturn(notification);

        Optional<Notification> result =
                notificationService.createNotification(notification);

        assertTrue(result.isPresent());
        assertEquals(1L, result.get().getId());

        verify(notificationRepository).save(notification);
    }

    @Test
    void skipNotificationWhenPreferenceDisabledTest() {

        NotificationPreference preference = new NotificationPreference();
        preference.setUserId(4L);
        preference.setNotificationType(NotificationType.GROUP);
        preference.setEnabled(false);

        when(preferenceRepository.findByUserIdAndNotificationType(
                4L, NotificationType.GROUP))
                .thenReturn(Optional.of(preference));

        Optional<Notification> result =
                notificationService.createNotification(notification);

        assertTrue(result.isEmpty());

        verify(notificationRepository, never()).save(any());
    }

    @Test
    void createNotificationWhenNoPreferenceExistsTest() {

        when(preferenceRepository.findByUserIdAndNotificationType(
                4L, NotificationType.GROUP))
                .thenReturn(Optional.empty());

        when(notificationRepository.save(notification))
                .thenReturn(notification);

        Optional<Notification> result =
                notificationService.createNotification(notification);

        assertTrue(result.isPresent());

        verify(notificationRepository).save(notification);
    }

    @Test
    void skipDuplicateNotificationTest() {

        notification.setDeduplicationKey("GROUP-101");

        when(preferenceRepository.findByUserIdAndNotificationType(
                4L, NotificationType.GROUP))
                .thenReturn(Optional.empty());

        when(notificationRepository
                .existsByRecipientUserIdAndDeduplicationKey(
                        4L, "GROUP-101"))
                .thenReturn(true);

        Optional<Notification> result =
                notificationService.createNotification(notification);

        assertTrue(result.isEmpty());

        verify(notificationRepository, never()).save(any());
    }

    @Test
    void allowSameEventForDifferentRecipientsTest() {

        notification.setRecipientUserId(99L);
        notification.setDeduplicationKey("GROUP-101");

        when(preferenceRepository.findByUserIdAndNotificationType(
                99L, NotificationType.GROUP))
                .thenReturn(Optional.empty());

        when(notificationRepository
                .existsByRecipientUserIdAndDeduplicationKey(
                        99L, "GROUP-101"))
                .thenReturn(false);

        when(notificationRepository.save(notification))
                .thenReturn(notification);

        Optional<Notification> result =
                notificationService.createNotification(notification);

        assertTrue(result.isPresent());

        verify(notificationRepository).save(notification);
    }

    @Test
    void allowNotificationWithoutDeduplicationKeyTest() {

        notification.setDeduplicationKey(null);

        when(preferenceRepository.findByUserIdAndNotificationType(
                4L, NotificationType.GROUP))
                .thenReturn(Optional.empty());

        when(notificationRepository.save(notification))
                .thenReturn(notification);

        Optional<Notification> result =
                notificationService.createNotification(notification);

        assertTrue(result.isPresent());

        verify(notificationRepository, never())
                .existsByRecipientUserIdAndDeduplicationKey(anyLong(), anyString());

        verify(notificationRepository).save(notification);
    }

    @Test
    void getUserNotificationsTest() {
        when(notificationRepository
                .findByRecipientUserIdOrderByCreatedAtDesc(4L))
                .thenReturn(List.of(notification));

        List<Notification> result =
                notificationService.getUserNotifications(4L);

        assertEquals(1, result.size());
        assertEquals(4L, result.get(0).getRecipientUserId());
    }

    @Test
    void getUnreadNotificationsTest() {
        when(notificationRepository
                .findByRecipientUserIdAndIsReadFalseOrderByCreatedAtDesc(4L))
                .thenReturn(List.of(notification));

        List<Notification> result =
                notificationService.getUnreadNotifications(4L);

        assertEquals(1, result.size());
        assertFalse(result.get(0).isRead());
    }

    @Test
    void markAsReadTest() {
        when(notificationRepository.findById(1L))
                .thenReturn(Optional.of(notification));

        when(notificationRepository.save(notification))
                .thenReturn(notification);

        Notification result =
                notificationService.markAsRead(1L, 4L);

        assertTrue(result.isRead());

        verify(notificationRepository).save(notification);
    }

    @Test
    void preventOtherUserFromMarkingNotificationAsReadTest() {
        when(notificationRepository.findById(1L))
                .thenReturn(Optional.of(notification));

        assertThrows(NotificationNotFoundException.class,
                () -> notificationService.markAsRead(1L, 99L));

        verify(notificationRepository, never()).save(any());
    }

    @Test
    void deleteNotificationTest() {
        when(notificationRepository.findById(1L))
                .thenReturn(Optional.of(notification));

        notificationService.deleteNotification(1L, 4L);

        verify(notificationRepository).delete(notification);
    }

    @Test
    void preventOtherUserFromDeletingNotificationTest() {
        when(notificationRepository.findById(1L))
                .thenReturn(Optional.of(notification));

        assertThrows(NotificationNotFoundException.class,
                () -> notificationService.deleteNotification(1L, 99L));

        verify(notificationRepository, never()).delete(any());
    }
}
