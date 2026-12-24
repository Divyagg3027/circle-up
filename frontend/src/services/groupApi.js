
import { apiRequest } from "./api";

// Get all groups
export async function getGroups() {
    return apiRequest("/groups", {
        method: "GET",
    });
}

// Create a group
export async function createGroup(groupData) {
    return apiRequest("/groups", {
        method: "POST",
        body: JSON.stringify(groupData),
    });
}

// Get one group
export async function getGroupById(groupId) {
    return apiRequest(`/groups/${groupId}`, {
        method: "GET",
    });
}

// Delete a group
export async function deleteGroup(groupId) {
    return apiRequest(`/groups/${groupId}`, {
        method: "DELETE",
    });
}
