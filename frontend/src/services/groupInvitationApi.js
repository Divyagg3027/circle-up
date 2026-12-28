import { apiRequest } from "./api";

const GROUPS_URL = "/api/v1/groups";
const INVITATIONS_URL = "/api/v1/invitations";

// Send a group invitation
export async function sendGroupInvitation(groupId, invitedUserId) {
    return apiRequest(`${GROUPS_URL}/${groupId}/invitations`, {
        method: "POST",
        body: JSON.stringify({
            invited_user_id: invitedUserId,
        }),
    });
}

// Get invitations received by the current user
export async function getReceivedInvitations() {
    return apiRequest(`${INVITATIONS_URL}/received`, {
        method: "GET",
    });
}

// Get all invitations for a group
export async function getGroupInvitations(groupId) {
    return apiRequest(`${GROUPS_URL}/${groupId}/invitations`, {
        method: "GET",
    });
}

// Accept an invitation
export async function acceptGroupInvitation(invitationId) {
    return apiRequest(`${INVITATIONS_URL}/${invitationId}/accept`, {
        method: "POST",
    });
}

// Reject an invitation
export async function rejectGroupInvitation(invitationId) {
    return apiRequest(`${INVITATIONS_URL}/${invitationId}/reject`, {
        method: "POST",
    });
}

// Cancel a pending invitation
export async function cancelGroupInvitation(invitationId) {
    return apiRequest(`${INVITATIONS_URL}/${invitationId}`, {
        method: "DELETE",
    });
}
