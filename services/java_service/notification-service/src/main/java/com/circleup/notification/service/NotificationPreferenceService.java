
package com.circleup.notification.service;

import com.circleup.notification.dto.NotificationPreferenceRequest;
import com.circleup.notification.dto.NotificationPreferenceResponse;
import com.circleup.notification.entity.NotificationPreference;
import com.circleup.notification.entity.NotificationType;
import com.circleup.notification.repository.NotificationPreferenceRepository;

import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class NotificationPreferenceService {

    private final NotificationPreferenceRepository preferenceRepository;

    public NotificationPreferenceService(
            NotificationPreferenceRepository preferenceRepository) {
        this.preferenceRepository = preferenceRepository;
    }

    // Get all preferences of a user
    public List<NotificationPreferenceResponse> getPreferences(Long userId) {

        List<NotificationPreferenceResponse> preferences = new ArrayList<>();

        for (NotificationType type : NotificationType.values()) {

            NotificationPreference preference =
                    preferenceRepository
                            .findByUserIdAndNotificationType(userId, type)
                            .orElse(null);

            boolean enabled = preference == null || preference.isEnabled();

            preferences.add(new NotificationPreferenceResponse(
                    userId,
                    type,
                    enabled
            ));
        }

        return preferences;
    }

    // Update one notification preference
    public NotificationPreferenceResponse updatePreference(
            Long userId,
            NotificationPreferenceRequest request) {

        NotificationPreference preference =
                preferenceRepository
                        .findByUserIdAndNotificationType(
                                userId,
                                request.getNotificationType())
                        .orElseGet(() -> {
                            NotificationPreference newPreference =
                                    new NotificationPreference();

                            newPreference.setUserId(userId);
                            newPreference.setNotificationType(
                                    request.getNotificationType());

                            return newPreference;
                        });

        preference.setEnabled(request.getEnabled());

        NotificationPreference savedPreference =
                preferenceRepository.save(preference);

        return new NotificationPreferenceResponse(
                savedPreference.getUserId(),
                savedPreference.getNotificationType(),
                savedPreference.isEnabled()
        );
    }
}
