
import { apiRequest } from "./api";

const GROUPS_URL = "/api/v1/groups/";

// Get all groups
export async function getGroups() {
    return apiRequest(GROUPS_URL, {
        method: "GET",
    });
}

// Create a group
export async function createGroup(groupData) {
    return apiRequest(GROUPS_URL, {
        method: "POST",
        body: JSON.stringify(groupData),
    });
}

// Get one group
export async function getGroupById(groupId) {
    return apiRequest(`${GROUPS_URL}${groupId}`, {
        method: "GET",
    });
}

// Update a group
export async function updateGroup(groupId, groupData) {
    return apiRequest(`${GROUPS_URL}${groupId}`, {
        method: "PATCH",
        body: JSON.stringify(groupData),
    });
}

// Delete a group
export async function deleteGroup(groupId) {
    return apiRequest(`${GROUPS_URL}${groupId}`, {
        method: "DELETE",
    });
}
