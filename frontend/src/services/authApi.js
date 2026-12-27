
import { apiRequest } from "./api";
export async function loginUser(userData) {
    return apiRequest("/api/auth/login", {
        method: "POST",
        body: JSON.stringify(userData),
    });
}

export async function registerUser(userData) {
    return apiRequest("/api/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
    });
}

export async function getCurrentUser() {
    return apiRequest("/api/auth/me", {
        method: "GET",
    });
}
