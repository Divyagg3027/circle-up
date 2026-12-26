
import { apiRequest } from "./api";

// Get all events
export function getEvents() {
    return apiRequest("/events");
}

// Get one event
export function getEventById(eventId) {
    return apiRequest(`/events/${encodeURIComponent(eventId)}`);
}

// Create an event
export function createEvent(eventData) {
    return apiRequest("/events", {
        method: "POST",
        body: JSON.stringify(eventData),
    });
}

// Update an event
export function updateEvent(eventId, eventData) {
    return apiRequest(`/events/${encodeURIComponent(eventId)}`, {
        method: "PATCH",
        body: JSON.stringify(eventData),
    });
}

// Delete an event
export function deleteEvent(eventId) {
    return apiRequest(`/events/${encodeURIComponent(eventId)}`, {
        method: "DELETE",
    });
}

// Join an event
export function joinEvent(eventId) {
    return apiRequest(
        `/events/${encodeURIComponent(eventId)}/participants`,
        {
            method: "POST",
        }
    );
}

// Get event participants
export function getEventParticipants(eventId) {
    return apiRequest(
        `/events/${encodeURIComponent(eventId)}/participants`
    );
}

// Cancel event participation
export function cancelParticipation(eventId) {
    return apiRequest(
        `/events/${encodeURIComponent(eventId)}/participants/me`,
        {
            method: "DELETE",
        }
    );
}
