
import { apiRequest } from "./api";

// Login API
export async function loginUser(userData) {
    return apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify(userData),
    });
}

// Registration API
export async function registerUser(userData) {
    return apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify(userData),
    });
}
