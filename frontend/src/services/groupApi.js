
import { apiRequest } from "./api";
const USER_ID = "replace-with-valid-user-id";

const GROUPS_URL = "/api/v1/groups/";

const headers = {
    "X-User-ID": USER_ID,
};

// Get all groups
export async function getGroups() {
    return apiRequest(GROUPS_URL, {
        method: "GET",
        headers,
    });
}

// Create a group
export async function createGroup(groupData) {
    return apiRequest(GROUPS_URL, {
        method: "POST",
        headers,
        body: JSON.stringify(groupData),
    });
}

// Get one group
export async function getGroupById(groupId) {
    return apiRequest(`${GROUPS_URL}${groupId}`, {
        method: "GET",
        headers,
    });
}

// Update a group
export async function updateGroup(groupId, groupData) {
    return apiRequest(`${GROUPS_URL}${groupId}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify(groupData),
    });
}

// Delete a group
export async function deleteGroup(groupId) {
    return apiRequest(`${GROUPS_URL}${groupId}`, {
        method: "DELETE",
        headers,
    });
}
