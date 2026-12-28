import { apiRequest } from "./api";

const GROUPS_URL = "/api/v1/groups/";

// Get all members of a group
export async function getGroupMembers(groupId) {
    return apiRequest(`${GROUPS_URL}${groupId}/members`, {
        method: "GET",
    });
}

// Update a member's role
export async function updateGroupMemberRole(groupId, userId, role) {
    return apiRequest(
        `${GROUPS_URL}${groupId}/members/${userId}/role`,
        {
            method: "PATCH",
            body: JSON.stringify({ role }),
        }
    );
}

// Remove a member from a group
export async function removeGroupMember(groupId, userId) {
    return apiRequest(
        `${GROUPS_URL}${groupId}/members/${userId}`,
        {
            method: "DELETE",
        }
    );
}

// Leave a group
export async function leaveGroup(groupId) {
    return apiRequest(`${GROUPS_URL}${groupId}/leave`, {
        method: "POST",
    });
}
